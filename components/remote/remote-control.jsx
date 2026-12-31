"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useReducedMotion } from "@/lib/hooks";
import { threeDigits } from "@/lib/utils";
import { typedDigit } from "@/components/remote/remote-keys";

const KEYBOARD_SETTING = "sidd-keyboard-tuning";
const KEYBOARD_SETTING_CHANGED = "sidd-keys";
const SEARCH_STEPS = 9;
const SEARCH_STEP_TIME = 45;
const FIRST_NUMBER = 100;
const LAST_NUMBER = 899;

function subscribeToKeyboardSetting(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(KEYBOARD_SETTING_CHANGED, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(KEYBOARD_SETTING_CHANGED, callback);
  };
}

function useKeyboardSetting() {
  const enabled = useSyncExternalStore(
    subscribeToKeyboardSetting,
    () => window.localStorage.getItem(KEYBOARD_SETTING) !== "off",
    () => true,
  );
  function toggle() {
    window.localStorage.setItem(KEYBOARD_SETTING, enabled ? "off" : "on");
    window.dispatchEvent(new Event(KEYBOARD_SETTING_CHANGED));
  }
  return [enabled, toggle];
}

function onceLoadedAndIdle(callback) {
  const requestIdle =
    window.requestIdleCallback ?? ((run) => setTimeout(run, 200));
  const cancelIdle = window.cancelIdleCallback ?? clearTimeout;
  let idle;
  const wait = () => {
    idle = requestIdle(callback, { timeout: 1500 });
  };
  if (document.readyState === "complete") wait();
  else window.addEventListener("load", wait, { once: true });
  return () => {
    window.removeEventListener("load", wait);
    cancelIdle(idle);
  };
}

function searchSequence(from, to) {
  const sequence = [];
  for (let step = 1; step < SEARCH_STEPS; step++) {
    const jitter = Math.round(Math.sin(step * 12.9898 + to) * 7);
    const number =
      Math.round(from + ((to - from) * step) / SEARCH_STEPS) + jitter;
    sequence.push(Math.min(LAST_NUMBER, Math.max(FIRST_NUMBER, number)));
  }
  return [...sequence, to];
}

function nextNumber(number) {
  return number < LAST_NUMBER ? number + 1 : FIRST_NUMBER;
}

function pageNumberAt(pathname, directory) {
  const page = directory.find(({ path }) => path === pathname);
  const typed = /^\/(\d{3})$/.exec(pathname)?.[1];
  return page?.number ?? Number(typed ?? 404);
}

export function RemoteControl({ directory }) {
  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [keyboardEnabled, toggleKeyboard] = useKeyboardSetting();

  const [RemoteDock, setRemoteDock] = useState(null);
  const [open, setOpen] = useState(false);
  const [entry, setEntry] = useState("");
  const [searching, setSearching] = useState(null);
  const [announcement, setAnnouncement] = useState("");
  const [arrivedAt, setArrivedAt] = useState(pathname);
  const searchTimer = useRef(null);
  const currentNumber = pageNumberAt(pathname, directory);

  if (arrivedAt !== pathname) {
    setArrivedAt(pathname);
    setSearching(null);
    setEntry("");
  }

  useEffect(() => {
    async function loadDock() {
      const dock = await import("@/components/remote/remote-dock");
      setRemoteDock(() => dock.RemoteDock);
    }
    return onceLoadedAndIdle(loadDock);
  }, []);

  useEffect(() => () => clearInterval(searchTimer.current), [pathname]);

  function visit(number) {
    const page = directory.find((item) => item.number === number);
    const path = page?.path ?? `/${threeDigits(number)}`;
    router.push(path);
    if (path === pathname) {
      clearInterval(searchTimer.current);
      setSearching(null);
      setEntry("");
    }
  }

  function jumpTo(number) {
    const page = directory.find((item) => item.number === number);
    setAnnouncement(
      `Page ${threeDigits(number)}, ${page?.title ?? "searching"}`,
    );
    clearInterval(searchTimer.current);

    if (reducedMotion) {
      setSearching(number);
      visit(number);
      return;
    }

    const sequence = searchSequence(currentNumber, number);
    let step = 0;
    setSearching(sequence[step]);
    searchTimer.current = setInterval(() => {
      step += 1;
      if (step < sequence.length) setSearching(sequence[step]);
      else setSearching((shown) => (shown === null ? null : nextNumber(shown)));
      if (step === sequence.length - 1) visit(number);
    }, SEARCH_STEP_TIME);
  }

  function changeOpen(nextOpen) {
    setOpen(nextOpen);
    if (!nextOpen) setEntry("");
  }

  function pushDigit(digit) {
    const next = entry.length === 3 ? digit : entry + digit;
    setEntry(next);
    if (next.length === 3) jumpTo(Number(next));
  }

  const onKeyDown = useEffectEvent((event) => {
    if (!keyboardEnabled || event.defaultPrevented) return;
    const digit = typedDigit(event);
    if (digit) {
      event.preventDefault();
      setOpen(true);
      pushDigit(digit);
    }
  });

  useEffect(() => {
    const listener = (event) => onKeyDown(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  return (
    <>
      {RemoteDock ? (
        <RemoteDock
          directory={directory}
          entry={entry}
          searching={searching}
          currentNumber={currentNumber}
          open={open}
          onOpenChange={changeOpen}
          onDigit={pushDigit}
          onClear={() => setEntry("")}
          onJump={jumpTo}
          keyboardEnabled={keyboardEnabled}
          onKeyboardToggle={toggleKeyboard}
        />
      ) : null}
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </>
  );
}
