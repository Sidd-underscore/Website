"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";
import { SiteContext, useReducedMotion } from "@/components/site/state";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { RemoteDock } from "@/components/site/remote-dock";

const BADGE =
  "key-lift relative flex h-[32px] w-full items-center gap-x-[4px] overflow-hidden whitespace-nowrap aria-[current=page]:outline-2 aria-[current=page]:outline-offset-2 aria-[current=page]:outline-paper aria-[current=page]:outline-dashed";

const BADGES = {
  blue: {
    className:
      "justify-center bg-blue px-[4px] text-paper [--key-shadow:var(--color-paper)]",
    face: (key) => (
      <>
        <span className="text-title font-bold tracking-tight uppercase">
          {key.label}
        </span>
        <span className="pixel bg-paper text-blue hidden px-[0.2ch] leading-none md:inline">
          P{key.number}
        </span>
      </>
    ),
  },
  green: {
    className:
      "border border-green bg-ink text-green [--key-shadow:var(--color-paper)]",
    face: (key) => (
      <>
        <span className="pixel flex-1 px-[0.4ch] text-center">
          {key.label.toUpperCase()}
          <span aria-hidden="true" className="glyph-cursor" />
        </span>
        <span className="pixel bg-green text-ink hidden h-full items-center px-[0.4ch] md:flex">
          P{key.number}
        </span>
      </>
    ),
  },
  yellow: {
    className:
      "justify-center bg-yellow px-[4px] text-ink [--key-shadow:var(--color-paper)]",
    face: (key) => (
      <>
        <span className="poster text-title leading-none">{key.label}</span>
        <span className="pixel text-yellow bg-ink hidden px-[0.2ch] leading-none md:inline">
          P{key.number}
        </span>
      </>
    ),
  },
  magenta: {
    className:
      "justify-center bg-magenta px-[4px] text-ink [--key-shadow:var(--color-paper)]",
    face: (key) => (
      <>
        <PixelIcon name="play" size={0.6} className="shrink-0" />
        <span className="text-title font-bold uppercase">{key.label}</span>
        <span className="pixel text-magenta bg-ink hidden px-[0.2ch] leading-none md:inline">
          P{key.number}
        </span>
      </>
    ),
  },
};

function useStoredFlag(key, eventName, fallback) {
  const subscribe = useCallback(
    (callback) => {
      window.addEventListener("storage", callback);
      window.addEventListener(eventName, callback);
      return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(eventName, callback);
      };
    },
    [eventName],
  );
  const value = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(key),
    () => null,
  );
  const set = useCallback(
    (next) => {
      window.localStorage.setItem(key, next);
      window.dispatchEvent(new Event(eventName));
    },
    [eventName, key],
  );
  return [value ?? fallback, set];
}

function useKeyboardJumps() {
  const [value, set] = useStoredFlag("sidd-keyboard-tuning", "sidd-keys", "on");
  const enabled = value !== "off";
  const toggle = useCallback(() => set(enabled ? "off" : "on"), [enabled, set]);
  return [enabled, toggle];
}

function searchSequence(from, to) {
  const steps = 9;
  const sequence = [];
  for (let step = 1; step < steps; step++) {
    const jitter = Math.round(Math.sin(step * 12.9898 + to) * 7);
    const value = Math.round(from + ((to - from) * step) / steps) + jitter;
    sequence.push(Math.min(899, Math.max(100, value)));
  }
  sequence.push(to);
  return sequence;
}

export function SiteShell({ directory, badgePages, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [keys, toggleKeys] = useKeyboardJumps();

  const [entry, setEntry] = useState("");
  const [searching, setSearching] = useState(null);
  const [remoteOpen, setRemoteOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [arrivedAt, setArrivedAt] = useState(pathname);

  const entryRef = useRef("");
  const timerRef = useRef(null);

  if (arrivedAt !== pathname) {
    setArrivedAt(pathname);
    setSearching(null);
    setEntry("");
  }

  useEffect(() => {
    entryRef.current = "";
    clearInterval(timerRef.current);
  }, [pathname]);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const current = directory.find((page) => page.path === pathname);
  const pathNumber = /^\/(\d{3})$/.exec(pathname)?.[1];
  const currentNumber =
    current?.number ?? (pathNumber ? Number(pathNumber) : 404);

  const updateEntry = useCallback((value) => {
    entryRef.current = value;
    setEntry(value);
  }, []);

  const jumpTo = useCallback(
    (digits) => {
      const number = Number(digits);
      const page = directory.find((item) => item.number === number);
      const target = page ? page.path : "/" + digits;
      const samePage = target.split("#")[0] === pathname;

      setAnnouncement(
        `Page ${digits}${page ? ", " + page.title : ", searching"}`,
      );

      const arrive = () => {
        if (page?.external) {
          window.location.assign(target);
          return;
        }
        router.push(target);
        if (samePage) {
          clearInterval(timerRef.current);
          setSearching(null);
          updateEntry("");
        }
      };

      clearInterval(timerRef.current);
      if (reducedMotion) {
        setSearching(number);
        arrive();
        return;
      }

      // Count from the page on screen now, read fresh rather than from a
      // value captured at render.
      const from =
        directory.find((item) => item.path === pathname)?.number ??
        (Number(/^\/(\d{3})$/.exec(pathname)?.[1]) || 404);
      const sequence = searchSequence(from, number);
      let step = 0;
      setSearching(sequence[0]);
      timerRef.current = setInterval(() => {
        step += 1;
        if (step < sequence.length) {
          setSearching(sequence[step]);
          if (step === sequence.length - 1) arrive();
          return;
        }
        // Still waiting on the page: keep the carousel turning.
        // Null means the page arrived between this tick and the interval
        // being cleared: leave it stopped.
        setSearching((value) =>
          value === null ? null : value >= 899 ? 100 : value + 1,
        );
      }, 45);
    },
    [directory, pathname, reducedMotion, router, updateEntry],
  );

  const pushDigit = useCallback(
    (digit) => {
      const previous = entryRef.current;
      const next = previous.length >= 3 ? digit : previous + digit;
      updateEntry(next);
      if (next.length === 3) jumpTo(next);
    },
    [jumpTo, updateEntry],
  );

  const openRemote = useCallback(() => setRemoteOpen(true), []);
  const clearEntry = useCallback(() => updateEntry(""), [updateEntry]);

  // Three digits typed anywhere jump to the pag
  useEffect(() => {
    function onKeyDown(event) {
      if (!keys || event.defaultPrevented) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest(
          "input, textarea, select, [contenteditable='true'], [contenteditable='']",
        )
      ) {
        return;
      }

      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        // Pick the remote up, so the digits show on its readout so cool
        setRemoteOpen(true);
        pushDigit(event.key);
        return;
      }

      if (event.key === "Escape") updateEntry("");
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [keys, pushDigit, updateEntry]);

  const state = useMemo(
    () => ({ keys, toggleKeys, openRemote }),
    [keys, toggleKeys, openRemote],
  );

  return (
    <SiteContext.Provider value={state}>
      <a
        href="#main"
        className="pixel bg-yellow text-ink sr-only px-[1ch] focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-50"
      >
        Skip to content
      </a>

      <header className="border-line bg-ink sticky top-0 z-40 border-b">
        <div className="page-frame pixel flex flex-wrap items-center gap-x-[1.5ch] gap-y-[5px] py-[5px] whitespace-nowrap">
          <NextLink href="/">
            <svg viewBox="0 0 260 16" preserveAspectRatio="none" class="w-full">
               <text
                 x="0"
                 y="17"
                 textLength="260"
                 lengthAdjust="spacingAndGlyphs"
                 class="fill-paper hover:fill-yellow font-bold tracking-tighter font-sans italic"
               >
                 SIDD.STUDIO
               </text>
             </svg>
          </NextLink>

          {/* 88x31 badges, the buttons every 2002 homepage lined up, each set
              in its own type like the HCD poster's city tiles. Below md they
              take a row of their own under the wordmark and drop their
              numbers. */}
          <nav
            aria-label="Sections"
            className="order-last w-full md:order-0 md:ml-auto md:w-auto"
          >
            <ul className="flex items-center gap-x-1.5 md:gap-x-2.5">
              {badgePages.map((key) => {
                const page = directory.find(
                  (item) => item.number === key.number,
                );
                const badge = BADGES[key.key];
                return (
                  <li key={key.key} className="min-w-0 flex-1 md:flex-none">
                    <NextLink
                      href={page.path}
                      aria-current={
                        current?.number === key.number ? "page" : undefined
                      }
                      aria-label={`${key.label} ${key.number}`}
                      className={cn(BADGE, badge.className)}
                    >
                      {badge.face(key)}
                    </NextLink>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      <RemoteDock
        directory={directory}
        entry={entry}
        searching={searching}
        currentNumber={currentNumber}
        open={remoteOpen}
        onOpenChange={setRemoteOpen}
        onDigit={pushDigit}
        onClear={clearEntry}
        onJump={jumpTo}
      />

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      {children}
    </SiteContext.Provider>
  );
}
