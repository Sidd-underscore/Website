"use client";

import { CHICAGO } from "@/data/films";
import { VideoPlayer } from "@/components/ui/video-player";

export function ChicagoPlayer() {
  return (
    <VideoPlayer
      name={`${CHICAGO.title.toLowerCase()}.mp4`}
      label="Chicago, live at Lincoln High School"
      poster={CHICAGO.poster}
      groups={[
        { layout: "keys", items: CHICAGO.films },
        {
          layout: "list",
          label: `Watch a clip (${CHICAGO.clips.length} clips)`,
          columns: true,
          items: CHICAGO.clips,
        },
      ]}
    />
  );
}
