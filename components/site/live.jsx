"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/components/site/state";
import { blockColour } from "@/components/site/text";
import { PixelIcon } from "@/components/ui/pixel-icon";

/*
  Things that flip on their own: the Lights renders. A bar fills while a
  render is up, and when it fills the next one comes up. They stop with
  their own PAUSE key, while the pointer or keyboard focus is inside, off
  screen, and for reduced motion.
*/

function useOnScreen(ref) {
  const [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return onScreen;
}

/**
 * Pause state for one carousel: its own PAUSE key, and a pause while the
 * visitor is pointing at it or working inside it.
 */
export function useAutoFlip(count, rootRef) {
  const [index, setIndex] = useState(0);
  const [holding, setHolding] = useState(false);
  const [paused, setPaused] = useState(false);
  const onScreen = useOnScreen(rootRef);
  const running = count > 1 && !holding && !paused && onScreen;

  return {
    index,
    holding,
    running,
    setIndex,
    step: (delta) => setIndex((value) => (value + delta + count) % count),
    toggle: () => setHolding((value) => !value),
    // Spread on the carousel's root element.
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      },
    },
  };
}

// A block and the gap after it, and the bevel plus air round the blocks.
// These mirror .win-progress in globals.css.
const BLOCK_STEP = 10;
const BLOCK_GAP = 2;
const WELL_INSET = 4;

/** How many whole blocks fit across the well, kept up to date on resize. */
function useBlockCount(ref) {
  const [count, setCount] = useState(0);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      const inner = element.clientWidth - 2 * WELL_INSET;
      setCount(Math.max(1, Math.floor((inner + BLOCK_GAP) / BLOCK_STEP)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
  return count;
}

/**
 * The bar that fills while a page is up: a Windows 98 progress bar, a sunken
 * well that fills a block at a time. Key it by page so it starts over; it
 * calls `onDone` when the last block lands. With reduced motion it stays
 * empty and nothing flips.
 */
export function FlipProgress({ running, duration, onDone, color = "paper", className }) {
  const reducedMotion = useReducedMotion();
  const wellRef = useRef(null);
  const blocks = useBlockCount(wellRef);
  return (
    <div ref={wellRef} aria-hidden="true" className={cn("win-progress", className)}>
      {reducedMotion || !blocks ? null : (
        <div
          className={cn("win-progress-fill", blockColour(color))}
          style={{
            "--flip": `${duration}ms`,
            "--blocks": blocks,
            // One step per block, starting empty and ending full.
            animationTimingFunction: `steps(${blocks + 1}, jump-none)`,
            animationPlayState: running ? "running" : "paused",
          }}
          onAnimationEnd={onDone}
        />
      )}
    </div>
  );
}

/** Previous, the count, next, and PAUSE/PLAY. */
export function FlipControls({ label, index, count, holding, onStep, onToggle, compact = false }) {
  return (
    <div className="pixel flex shrink-0 items-center">
      <button
        type="button"
        onClick={() => onStep(-1)}
        className="group flex cursor-pointer items-center px-[0.6ch] py-[0.3em] text-paper hover:bg-paper/10"
      >
        <PixelIcon
          name="prev"
          label={`Previous ${label}`}
          className="ease-step motion-safe:transition-[translate] motion-safe:duration-100 motion-safe:group-hover:-translate-x-[3px] motion-safe:group-active:-translate-x-[6px]"
        />
      </button>
      <span className="min-w-[3.5ch] text-center text-mute" aria-hidden="true">
        {index + 1}/{count}
      </span>
      <button
        type="button"
        onClick={() => onStep(1)}
        className="group flex cursor-pointer items-center px-[0.6ch] py-[0.3em] text-paper hover:bg-paper/10"
      >
        <PixelIcon
          name="next"
          label={`Next ${label}`}
          className="ease-step motion-safe:transition-[translate] motion-safe:duration-100 motion-safe:group-hover:translate-x-[3px] motion-safe:group-active:translate-x-[6px]"
        />
      </button>
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "key-lift ml-[0.8ch] flex cursor-pointer items-center gap-x-[0.6ch] border-2 px-[0.6ch]",
          holding
            ? "border-yellow bg-yellow text-ink hover:border-paper hover:bg-paper"
            : "border-edge text-paper hover:border-paper",
        )}
      >
        <PixelIcon name={holding ? "play" : "pause"} />
        <span className={compact ? "sr-only" : undefined}>
          {holding ? "PLAY" : "PAUSE"}
        </span>
        <span className="sr-only"> {label}</span>
      </button>
    </div>
  );
}
