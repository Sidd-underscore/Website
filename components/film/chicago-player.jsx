import { VideoPlayer } from "@/components/ui/video-player";
import { CHICAGO } from "@/data/films";

export function ChicagoPlayer({ sizes }) {
  const { films, clips, poster } = CHICAGO;
  return (
    <VideoPlayer
      fileName="chicago.mp4"
      label="Chicago, live at Lincoln High School"
      poster={poster}
      sizes={sizes}
      groups={[
        { layout: "buttons", videos: films },
        {
          layout: "list",
          label: `Watch a clip (${clips.length} clips)`,
          twoColumns: true,
          videos: clips,
        },
      ]}
    />
  );
}
