"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import {
  REMOTE_KEYS,
  findKey,
  neighbourPage,
  typedDigit,
} from "@/components/remote/remote-keys";
import { RemoteWindow } from "@/components/remote/remote-window";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WIN_BUTTON } from "@/components/ui/win-button";

const NUDGE_TIMES = [4000, 15000];
const CURSOR_BLINK = 500;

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

async function loadScene(options) {
  const [{ createRemoteScene }, modelData] = await Promise.all([
    import("@/components/remote/remote-scene"),
    fetch("/models/remote.glb").then((response) => response.arrayBuffer()),
  ]);
  return createRemoteScene({ ...options, modelData });
}

export function RemoteDock({
  directory,
  entry,
  searching,
  currentNumber,
  open,
  onOpenChange,
  onDigit,
  onClear,
  onJump,
  keyboardEnabled,
  onKeyboardToggle,
}) {
  const reducedMotion = useReducedMotion();
  const [status, setStatus] = useState("loading");
  const ready = status === "ready";
  const failed = status === "failed";

  const dockRef = useRef(null);
  const canvasRef = useRef(null);
  const zapLayerRef = useRef(null);
  const focusRingRef = useRef(null);
  const tooltipRef = useRef(null);
  const toggleRef = useRef(null);
  const firstDigitRef = useRef(null);
  const sceneRef = useRef(null);

  function close({ refocus = false } = {}) {
    onOpenChange(false);
    if (refocus) toggleRef.current.focus();
  }

  function press(name) {
    const { digit, page, step } = findKey(name);
    sceneRef.current?.sendSignal({ key: name });
    if (digit) onDigit(digit);
    else if (page) onJump(page);
    else if (step) onJump(neighbourPage(currentNumber, step));
    else if (name === "key_clr") onClear();
    else close({ refocus: true });
  }

  const onKeyPress = useEffectEvent(press);
  const onMiss = useEffectEvent(() => close());
  const readState = useEffectEvent(() => ({
    open,
    entry,
    searching,
    currentNumber,
    reducedMotion,
    directory,
  }));

  useEffect(() => {
    let cancelled = false;

    async function start() {
      try {
        const scene = await loadScene({
          canvas: canvasRef.current,
          zapLayer: zapLayerRef.current,
          focusRing: focusRingRef.current,
          tooltip: tooltipRef.current,
          readState: () => readState(),
          onKeyPress: (name) => onKeyPress(name),
          onMiss: () => onMiss(),
        });
        if (cancelled) return scene.dispose();
        sceneRef.current = scene;
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("failed");
      }
    }

    const stopWaiting = onceLoadedAndIdle(start);
    return () => {
      cancelled = true;
      stopWaiting();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const nudges = NUDGE_TIMES.map((delay) =>
      setTimeout(() => sceneRef.current.nudge(), delay),
    );
    return () => nudges.forEach(clearTimeout);
  }, [ready]);

  useEffect(() => {
    sceneRef.current?.refresh();
  }, [entry, searching, currentNumber, open]);

  useEffect(() => {
    if (searching !== null) sceneRef.current?.sendSignal({ zap: false });
  }, [searching]);

  useEffect(() => {
    if (!entry || entry.length === 3) return;
    const blink = setInterval(
      () => sceneRef.current?.blinkCursor(),
      CURSOR_BLINK,
    );
    return () => clearInterval(blink);
  }, [entry]);

  useEffect(() => {
    if (open) firstDigitRef.current?.focus({ preventScroll: true });
    else sceneRef.current?.focusKey(null);
  }, [open]);

  useEffect(() => {
    if (!keyboardEnabled) return;
    function onKeyDown(event) {
      const digit = typedDigit(event);
      if (digit) sceneRef.current?.sendSignal({ key: `key_${digit}` });
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [keyboardEnabled]);

  const onOutsidePointer = useEffectEvent((event) => {
    if (!dockRef.current.contains(event.target)) close();
  });
  const onEscape = useEffectEvent(() => close({ refocus: true }));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => onOutsidePointer(event);
    const onKeyDown = (event) => {
      if (event.key === "Escape") onEscape();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function onBlur(event) {
    const next = event.relatedTarget;
    if (open && next && !event.currentTarget.contains(next)) close();
  }

  function onKeyFocus(event, name) {
    if (event.target.matches(":focus-visible"))
      sceneRef.current?.focusKey(name);
  }

  return (
    <aside
      ref={dockRef}
      aria-label="Remote control"
      onBlur={onBlur}
      className="hand-none pointer-events-none fixed right-2 bottom-2 z-30 aspect-2/5 max-h-[min(620px,100dvh-96px)] w-[min(46vw,clamp(170px,40dvh-38px,248px))] sm:right-4 sm:bottom-4"
    >
      <div
        ref={zapLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          "absolute inset-0 size-full touch-none",
          open && !failed ? "pointer-events-auto" : "pointer-events-none",
          ready ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        ref={focusRingRef}
        hidden
        aria-hidden="true"
        className="outline-ink pointer-events-none absolute outline-2 outline-dashed"
      />

      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? "remote" : undefined}
        aria-label="Remote"
        onClick={() => onOpenChange(!open)}
        onPointerEnter={() => sceneRef.current?.setHovered(true)}
        onPointerLeave={() => sceneRef.current?.setHovered(false)}
        onPointerMove={(event) => sceneRef.current?.aimAt(event)}
        className={cn(
          "absolute",
          open ? "pointer-events-none" : "pointer-events-auto",
          failed
            ? cn(
                WIN_BUTTON,
                "focus-inset-4 pixel right-0 bottom-0 flex h-8 w-22 items-center justify-center gap-x-1.5",
              )
            : "outline-indigo-11 focus-visible:ring-ink right-[4%] bottom-[1.5%] aspect-3/5 h-[30%] max-h-[150px] min-h-[72px] cursor-pointer focus-visible:ring-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashed",
        )}
      >
        {failed ? (
          <>
            <PixelIcon name="keypad" />
            Remote
          </>
        ) : null}
      </button>

      {open ? (
        <div id="remote">
          {failed ? null : (
            <div role="group" aria-label="Keys" className="sr-only">
              {REMOTE_KEYS.map(({ name, tip }) => (
                <button
                  key={name}
                  ref={name === "key_1" ? firstDigitRef : undefined}
                  type="button"
                  onFocus={(event) => onKeyFocus(event, name)}
                  onBlur={() => sceneRef.current?.focusKey(null)}
                  onClick={() => press(name)}
                >
                  {tip}
                </button>
              ))}
            </div>
          )}

          <RemoteWindow
            entry={entry}
            searching={searching}
            currentNumber={currentNumber}
            keyboardEnabled={keyboardEnabled}
            showKeypad={failed}
            className={
              failed
                ? "right-0 bottom-10 max-h-[calc(100dvh-4rem)] w-60"
                : "tall:top-[7%] tall:bottom-auto right-full bottom-0 mr-2.5 max-h-[calc(100dvh-2rem)] w-52 max-w-[calc(100vw-100%-1.75rem)]"
            }
            onClose={() => close({ refocus: true })}
            onVisit={() => sceneRef.current?.sendSignal()}
            onDigit={onDigit}
            onClear={onClear}
            onKeyboardToggle={onKeyboardToggle}
          />
        </div>
      ) : null}

      <p
        ref={tooltipRef}
        hidden
        aria-hidden="true"
        className="pixel bg-win-tip text-ink border-ink pointer-events-none absolute z-10 -translate-x-1/2 border px-1.5 whitespace-nowrap"
      />
    </aside>
  );
}
