"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/components/site/state";
import { FILL } from "@/lib/colors";
import { KEY_LIFT } from "@/components/ui/button";
import { PixelIcon } from "@/components/ui/pixel-icon";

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
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setPaused(false);
      },
    },
  };
}

const BLOCK_STEP = 8;
const BLOCK_GAP = 2;
const WELL_INSET = 4;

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

export function FlipProgress({
  running,
  duration,
  onDone,
  color = "paper",
  className,
}) {
  const reducedMotion = useReducedMotion();
  const wellRef = useRef(null);
  const blocks = useBlockCount(wellRef);
  return (
    <div
      ref={wellRef}
      aria-hidden="true"
      className={cn("bg-well shadow-win-sunken h-[18px] p-[4px]", className)}
    >
      {reducedMotion || !blocks ? null : (
        <div
          className={cn(
            "animate-wipe-right h-full mask-[repeating-linear-gradient(to_right,black_0_8px,transparent_8px_10px)] motion-reduce:hidden",
            FILL[color],
          )}
          style={{
            width: blocks * BLOCK_STEP,
            animationDuration: `${duration}ms`,
            animationTimingFunction: `steps(${blocks + 1}, jump-none)`,
            animationPlayState: running ? "running" : "paused",
          }}
          onAnimationEnd={onDone}
        />
      )}
    </div>
  );
}

function StepButton({ name, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group text-paper hover:bg-paper/10 flex cursor-pointer items-center px-[0.6ch] py-[0.3em]"
    >
      <PixelIcon
        name={name}
        label={label}
        className={cn(
          "ease-step motion-safe:transition-[translate] motion-safe:duration-100",
          name === "prev"
            ? "motion-safe:group-hover:-translate-x-0.75 motion-safe:group-active:-translate-x-1.5"
            : "motion-safe:group-hover:translate-x-0.75 motion-safe:group-active:translate-x-1.5",
        )}
      />
    </button>
  );
}

export function FlipControls({
  label,
  index,
  count,
  holding,
  onStep,
  onToggle,
  compact = false,
}) {
  return (
    <div className="pixel flex shrink-0 items-center">
      <StepButton
        name="prev"
        label={`Previous ${label}`}
        onClick={() => onStep(-1)}
      />
      <span className="text-mute min-w-[3.5ch] text-center" aria-hidden="true">
        {index + 1}/{count}
      </span>
      <StepButton
        name="next"
        label={`Next ${label}`}
        onClick={() => onStep(1)}
      />
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          KEY_LIFT,
          "ml-[0.8ch] flex cursor-pointer items-center gap-x-[0.6ch] border-2 px-[0.6ch]",
          holding
            ? "border-yellow bg-yellow text-ink hover:border-paper hover:bg-paper"
            : "border-edge bg-ink text-paper hover:border-paper",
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
