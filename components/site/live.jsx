"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/components/site/state";
import { blockColour } from "@/components/site/text";
import { PixelIcon } from "@/components/ui/pixel-icon";

/*
  Things that flip on their own: the Lights renders. A bar fills while a
  render is up, and when it fills the next one
  comes up. They stop with their own PAUSE key, while the
  pointer or keyboard focus is inside, off screen, and for reduced motion.
*/

/** Whether an element is on screen. */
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
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(false);
  const onScreen = useOnScreen(rootRef);

  const holding = held;
  const running = count > 1 && !holding && !paused && onScreen;

  return {
    index,
    holding,
    running,
    setIndex,
    step: (delta) => setIndex((value) => (value + delta + count) % count),
    toggle: () => setHeld((value) => !value),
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

/**
 * The bar that fills while a page is up. Key it by page so it starts over;
 * it calls `onDone` when it fills. With reduced motion it stays empty and
 * nothing flips.
 */
export function FlipProgress({ running, duration, onDone, color = "paper", className }) {
  const reducedMotion = useReducedMotion();
  return (
    <div aria-hidden="true" className={cn("h-[2px] bg-line", className)}>
      {reducedMotion ? null : (
        <div
          className={cn("flip-progress h-full", blockColour(color))}
          style={{
            "--flip": `${duration}ms`,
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
