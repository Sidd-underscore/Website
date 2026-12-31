"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { Stepper } from "@/components/ui/stepper";
import { useOnScreen, useReducedMotion } from "@/lib/hooks";

export function useSlideshow(count, containerRef) {
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [inUse, setInUse] = useState(false);
  const onScreen = useOnScreen(containerRef);

  function onBlur(event) {
    const focusLeft = !event.currentTarget.contains(event.relatedTarget);
    if (focusLeft) setInUse(false);
  }

  return {
    index,
    count,
    stopped,
    running: count > 1 && onScreen && !stopped && !inUse,
    show: setIndex,
    step: (by) => setIndex((current) => (current + by + count) % count),
    toggle: () => setStopped(!stopped),
    pauseWhileInUse: {
      onPointerEnter: () => setInUse(true),
      onPointerLeave: () => setInUse(false),
      onFocus: () => setInUse(true),
      onBlur,
    },
  };
}

const STEP_WIDTH = 8;
const BLOCK_GAP = 2;
const TRACK_PADDING = 4;

function useStepCount(trackRef) {
  const [count, setCount] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    function measure() {
      const room = track.clientWidth - 2 * TRACK_PADDING + BLOCK_GAP;
      setCount(Math.max(1, Math.floor(room / STEP_WIDTH)));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [trackRef]);

  return count;
}

export function SlideshowProgress({ running, duration, onDone }) {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef(null);
  const steps = useStepCount(trackRef);
  const isAnimated = steps > 0 && !reducedMotion;

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="bg-ink shadow-windows-sunken h-[18px] p-[4px]"
    >
      {isAnimated ? (
        <div
          className="animate-wipe-right bg-yellow-9 h-full mask-[repeating-linear-gradient(to_right,black_0_8px,transparent_8px_10px)]"
          style={{
            width: steps * STEP_WIDTH,
            animationDuration: `${duration}ms`,
            animationTimingFunction: `steps(${steps + 1}, jump-none)`,
            animationPlayState: running ? "running" : "paused",
          }}
          onAnimationEnd={onDone}
        />
      ) : null}
    </div>
  );
}

export function SlideshowControls({ slideshow, label, description }) {
  const { index, count, running, stopped, step, toggle } = slideshow;
  return (
    <div className="flex items-center gap-x-2">
      <Stepper
        loops
        label={label}
        description={description}
        index={index}
        count={count}
        quiet={running}
        onStep={step}
      />
      <Button
        variant={stopped ? "solid" : "outline"}
        color="yellow"
        onClick={toggle}
      >
        <PixelIcon name={stopped ? "play" : "pause"} />
        {stopped ? "Play" : "Pause"}
        <span className="sr-only"> {label}</span>
      </Button>
    </div>
  );
}
