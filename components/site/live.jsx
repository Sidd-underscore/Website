"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/site/state";
import { Button } from "@/components/ui/button";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { Stepper } from "@/components/ui/stepper";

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

export function FlipProgress({ running, duration, onDone }) {
  const reducedMotion = useReducedMotion();
  const wellRef = useRef(null);
  const blocks = useBlockCount(wellRef);
  return (
    <div
      ref={wellRef}
      aria-hidden="true"
      className="bg-well shadow-win-sunken h-[18px] p-[4px]"
    >
      {reducedMotion || !blocks ? null : (
        <div
          className="animate-wipe-right bg-yellow h-full mask-[repeating-linear-gradient(to_right,black_0_8px,transparent_8px_10px)]"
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

export function FlipControls({
  label,
  description,
  index,
  count,
  running,
  holding,
  onStep,
  onToggle,
}) {
  return (
    <div className="flex items-center gap-x-2">
      <Stepper
        loops
        label={label}
        description={description}
        index={index}
        count={count}
        quiet={running}
        onStep={onStep}
      />
      <Button
        variant={holding ? "solid" : "outline"}
        color="yellow"
        onClick={onToggle}
      >
        <PixelIcon name={holding ? "play" : "pause"} />
        {holding ? "Play" : "Pause"}
        <span className="sr-only"> {label}</span>
      </Button>
    </div>
  );
}
