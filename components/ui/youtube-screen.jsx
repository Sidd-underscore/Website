"use client";

import { useRef } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";
import { Photo } from "@/components/ui/photo";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WinButton } from "@/components/ui/win-button";

export function YouTubeScreen({
  embed,
  title,
  playLabel = title,
  poster,
  playing,
  onPlay,
  className,
  ...props
}) {
  const frameRef = useRef(null);

  function play() {
    flushSync(onPlay);
    frameRef.current.focus();
  }

  return (
    <div
      className={cn("bg-ink relative aspect-video overflow-hidden", className)}
      {...props}
    >
      {playing ? (
        <iframe
          key={embed}
          ref={frameRef}
          src={`https://www.youtube-nocookie.com/embed${embed}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <>
          <Photo
            key={poster}
            frame={false}
            src={poster}
            sizes="(min-width: 64rem) 60vw, 100vw"
            className="absolute inset-0"
          />
          <div className="bg-ink/30 absolute inset-0 flex items-end justify-center p-4">
            <WinButton onClick={play} className="pixel max-w-full normal-case">
              <PixelIcon name="play" />
              <span className="min-w-0">Play {playLabel}</span>
            </WinButton>
          </div>
        </>
      )}
    </div>
  );
}
