"use client";

import { useState } from "react";
import { YouTubeScreen } from "@/components/ui/youtube-screen";
import { cn } from "@/lib/utils";

export function VideoEmbed({ id, playlist, title, poster, className }) {
  const [playing, setPlaying] = useState(false);
  return (
    <YouTubeScreen
      embed={
        playlist
          ? `?listType=playlist&list=${playlist}&autoplay=1`
          : `/${id}?autoplay=1`
      }
      title={title}
      poster={poster}
      playing={playing}
      onPlay={() => setPlaying(true)}
      className={cn("not-prose border-paper w-full border-2", className)}
    />
  );
}
