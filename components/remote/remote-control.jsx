"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import {
  nextNumber,
  NUMBER_LENGTH,
  pageNumberAt,
  searchSequence,
} from "@/components/remote/page-numbers";
import { typedDigit } from "@/components/remote/remote-keys";
import { useKeyboardSetting } from "@/components/remote/use-keyboard-setting";
import { useReducedMotion } from "@/lib/hooks";
import { threeDigits } from "@/lib/utils";
import { whenLoadedAndIdle } from "@/lib/when-idle";

const SEARCH_STEP_TIME = 45;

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
    return whenLoadedAndIdle(loadDock);
  }, []);

  useEffect(() => () => clearInterval(searchTimer.current), [pathname]);

  function visit(path) {
    router.push(path);
    if (path !== pathname) return;
    clearInterval(searchTimer.current);
    setSearching(null);
    setEntry("");
  }

  function jumpTo(number) {
    const page = directory.find((item) => item.number === number);
    const path = page?.path ?? `/${threeDigits(number)}`;
    const title = page?.title ?? "searching";
    setAnnouncement(`Page ${threeDigits(number)}, ${title}`);
    clearInterval(searchTimer.current);

    if (reducedMotion) {
      setSearching(number);
      visit(path);
      return;
    }

    const sequence = searchSequence(currentNumber, number);
    let step = 0;

    function showNextNumber() {
      step += 1;
      if (step < sequence.length) setSearching(sequence[step]);
      else setSearching((shown) => (shown === null ? null : nextNumber(shown)));
      if (step === sequence.length - 1) visit(path);
    }

    setSearching(sequence[step]);
    searchTimer.current = setInterval(showNextNumber, SEARCH_STEP_TIME);
  }

  function changeOpen(nextOpen) {
    setOpen(nextOpen);
    if (!nextOpen) setEntry("");
  }

  function enterDigit(digit) {
    const isComplete = entry.length === NUMBER_LENGTH;
    const next = isComplete ? digit : entry + digit;
    setEntry(next);
    if (next.length === NUMBER_LENGTH) jumpTo(Number(next));
  }

  const onKeyDown = useEffectEvent((event) => {
    if (!keyboardEnabled || event.defaultPrevented) return;
    const digit = typedDigit(event);
    if (!digit) return;
    event.preventDefault();
    setOpen(true);
    enterDigit(digit);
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
          onDigit={enterDigit}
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
