"use client";

import { Dialog } from "radix-ui";
import { useRef } from "react";
import { neighbourPage } from "@/components/remote/page-numbers";
import {
  CLEAR_KEY,
  digitKeyName,
  findKey,
  REMOTE_KEYS,
} from "@/components/remote/remote-keys";
import { RemoteWindow } from "@/components/remote/remote-window";
import { useRemoteScene } from "@/components/remote/use-remote-scene";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WINDOWS_BUTTON } from "@/components/ui/windows-button";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const OVER_PARKED_REMOTE =
  "outline-indigo-11 focus-visible:ring-ink right-[4%] bottom-[1.5%] aspect-3/5 h-[30%] max-h-[150px] min-h-[72px] cursor-pointer focus-visible:ring-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashed";

const PLAIN_BUTTON = cn(
  WINDOWS_BUTTON,
  "focus-inset-4 pixel right-0 bottom-0 flex h-8 w-22 items-center justify-center gap-x-1.5",
);

const WINDOW_BESIDE_REMOTE =
  "tall:top-[7%] tall:bottom-auto right-full bottom-0 mr-2.5 max-h-[calc(100dvh-2rem)] w-52 max-w-[calc(100vw-100%-1.75rem)]";

const WINDOW_ABOVE_BUTTON = "right-0 bottom-10 max-h-[calc(100dvh-4rem)] w-60";

function PickUpButton({ sceneRef, open, failed }) {
  return (
    <Dialog.Trigger
      aria-label="Remote"
      onPointerEnter={() => sceneRef.current?.setHovered(true)}
      onPointerLeave={() => sceneRef.current?.setHovered(false)}
      onPointerMove={(event) => sceneRef.current?.aimAt(event)}
      className={cn(
        "absolute",
        open ? "pointer-events-none" : "pointer-events-auto",
        failed ? PLAIN_BUTTON : OVER_PARKED_REMOTE,
      )}
    >
      {failed ? (
        <>
          <PixelIcon name="keypad" />
          Remote
        </>
      ) : null}
    </Dialog.Trigger>
  );
}

function AccessibleKeys({ sceneRef, firstDigitRef, onPress }) {
  function showFocus(event, name) {
    const isVisible = event.target.matches(":focus-visible");
    if (isVisible) sceneRef.current?.focusKey(name);
  }

  return (
    <div role="group" aria-label="Keys" className="sr-only">
      {REMOTE_KEYS.map(({ name, description }) => (
        <button
          key={name}
          ref={name === digitKeyName(1) ? firstDigitRef : undefined}
          type="button"
          onFocus={(event) => showFocus(event, name)}
          onBlur={() => sceneRef.current?.focusKey(null)}
          onClick={() => onPress(name)}
        >
          {description}
        </button>
      ))}
    </div>
  );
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
  const dockRef = useRef(null);
  const firstDigitRef = useRef(null);
  const {
    status,
    pressKey,
    sceneRef,
    canvasRef,
    zapLayerRef,
    focusRingRef,
    tooltipRef,
  } = useRemoteScene({
    state: { directory, entry, searching, currentNumber, open, reducedMotion },
    keyboardEnabled,
    onKeyPress: runKey,
    onMiss: () => onOpenChange(false),
  });
  const ready = status === "ready";
  const failed = status === "failed";

  function runKey(name) {
    const { digit, page, step } = findKey(name);
    if (digit) onDigit(digit);
    else if (page) onJump(page);
    else if (step) onJump(neighbourPage(currentNumber, step));
    else if (name === CLEAR_KEY) onClear();
    else onOpenChange(false);
  }

  function startOnFirstDigit(event) {
    if (failed) return;
    event.preventDefault();
    firstDigitRef.current.focus({ preventScroll: true });
  }

  function keepOpenForDock(event) {
    if (dockRef.current.contains(event.target)) event.preventDefault();
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange} modal={false}>
      <aside
        ref={dockRef}
        aria-label="Remote control"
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

        <PickUpButton sceneRef={sceneRef} open={open} failed={failed} />

        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={startOnFirstDigit}
          onInteractOutside={keepOpenForDock}
          className="outline-none"
        >
          {failed ? null : (
            <AccessibleKeys
              sceneRef={sceneRef}
              firstDigitRef={firstDigitRef}
              onPress={pressKey}
            />
          )}
          <RemoteWindow
            entry={entry}
            searching={searching}
            currentNumber={currentNumber}
            keyboardEnabled={keyboardEnabled}
            showKeypad={failed}
            className={failed ? WINDOW_ABOVE_BUTTON : WINDOW_BESIDE_REMOTE}
            onVisit={() => sceneRef.current?.sendSignal()}
            onDigit={onDigit}
            onClear={onClear}
            onKeyboardToggle={onKeyboardToggle}
          />
        </Dialog.Content>

        <p
          ref={tooltipRef}
          hidden
          aria-hidden="true"
          className="pixel bg-windows-tooltip text-ink border-ink pointer-events-none absolute z-10 -translate-x-1/2 border px-1.5 whitespace-nowrap"
        />
      </aside>
    </Dialog.Root>
  );
}
