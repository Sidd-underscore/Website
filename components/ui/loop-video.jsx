"use client";

import { useReducedMotion } from "@/components/site/state";

export function LoopVideo({ src, poster, width, height, label, className }) {
  const reduced = useReducedMotion();
  return (
    <video
      key={reduced ? "still" : "loop"}
      src={src}
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      className={className}
      muted
      loop
      playsInline
      preload={reduced ? "none" : "metadata"}
      autoPlay={!reduced}
      controls={reduced}
    />
  );
}
