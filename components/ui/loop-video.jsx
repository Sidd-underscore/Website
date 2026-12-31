"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/site/state";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WinButton } from "@/components/ui/win-button";

export function LoopVideo({ src, poster, width, height, label, className }) {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (reducedMotion) video.pause();
    else video.play().catch(() => {});
  }, [reducedMotion]);

  function toggle() {
    const video = videoRef.current;
    if (video.paused) video.play();
    else video.pause();
  }

  return (
    <div className="relative">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        width={width}
        height={height}
        aria-label={label}
        className={className}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <WinButton onClick={toggle} className="pixel absolute bottom-4 left-4">
        <PixelIcon name={playing ? "pause" : "play"} />
        {playing ? "Pause" : "Play"}
        <span className="sr-only"> the video</span>
      </WinButton>
    </div>
  );
}
