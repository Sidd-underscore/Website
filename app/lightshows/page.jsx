import { LightsPage } from "@/components/lightshows/p300";
import { Frame, PageTitle } from "@/components/site/text";
import { shorts, shows, snapshots } from "@/lib/lightshows";

export const metadata = {
  title: "Lightshows",
  description:
    "Lightshows for EDM tracks, designed in Blender, programmed on ETC Eos and rendered in Capture. Watch the renders cycle, then play any show on demand.",
};

export default function LightshowsPage() {
  return (
    <Frame data-face="lights" className="flex flex-col gap-y-16 pt-8">
      <PageTitle number={300} title="Lights" color="yellow" face="lights">
        <p className="text-mute text-lg">
          Lightshows for EDM tracks: rigs built in Blender, programmed on ETC
          Eos and rendered in Capture.
        </p>
      </PageTitle>
      <LightsPage snapshots={snapshots} shows={shows} shorts={shorts} />
    </Frame>
  );
}
