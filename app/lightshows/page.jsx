import { LightsPage } from "@/components/lightshows/p300";
import { Frame, PageTitle } from "@/components/site/text";
import { shorts, shows } from "@/data/shows";
import { rigs } from "@/lib/lightshows";

export const metadata = {
  title: "Lightshows",
  description:
    "Lightshows for EDM tracks, designed in Blender, programmed on ETC Eos and rendered in Capture. Watch a show or see renders here.",
};

export default function LightshowsPage() {
  return (
    <Frame face="lights" className="flex flex-col gap-y-16 pt-8">
      <PageTitle number={300} title="Lights" face="lights" />
      <LightsPage rigs={rigs} shows={shows} shorts={shorts} />
    </Frame>
  );
}
