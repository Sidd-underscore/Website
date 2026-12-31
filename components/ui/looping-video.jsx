"use client";

import { useEffect, useRef, useState } from "react";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WindowsButton } from "@/components/ui/windows-button";
import { useOnScreen, useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function LoopingVideo({ src, poster, width, height, label, className }) {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef(null);
  const onScreen = useOnScreen(videoRef);
  const [playing, setPlaying] = useState(false);
  const [visitorChoice, setVisitorChoice] = useState(null);
  const shouldPlay = onScreen && (visitorChoice ?? !reducedMotion);

  useEffect(() => {
    const video = videoRef.current;
    if (shouldPlay) video.play().catch(() => {});
    else video.pause();
  }, [shouldPlay]);

  function toggle() {
    const video = videoRef.current;
    setVisitorChoice(video.paused);
    if (video.paused) video.play().catch(() => {});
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
        className={cn("object-cover", className)}
        style={{ aspectRatio: `${width} / ${height}` }}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <WindowsButton
        onClick={toggle}
        className="pixel absolute bottom-4 left-4"
      >
        <PixelIcon name={playing ? "pause" : "play"} />
        {playing ? "Pause" : "Play"}
        <span className="sr-only"> the video</span>
      </WindowsButton>
    </div>
  );
}
