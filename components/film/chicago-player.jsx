"use client";

import { CHICAGO } from "@/data/films";
import { VideoPlayer } from "@/components/ui/video-player";

/*
  Chicago in the shared media player: the full movie and the trailer as
  two keys, then every song in a list box, all 16 at once so none hide
  behind a scrollbar. One poster stands in for every video.
*/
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
