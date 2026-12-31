import { RenderMonitor } from "@/components/lightshows/render-monitor";
import { Section } from "@/components/site/section";
import { Frame, PageTitle } from "@/components/site/text";
import { Action } from "@/components/ui/action";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { VideoPlayer } from "@/components/ui/video-player";
import { shorts, shows, showTitle } from "@/data/shows";
import { SITE } from "@/data/site.mjs";
import { rigs } from "@/lib/lightshows";

export const metadata = {
  title: "Lightshows",
  description:
    "Lightshows for EDM tracks, designed in Blender, programmed on ETC Eos and rendered in Capture. Watch a show or see renders here.",
};

const STEPS = [
  {
    tool: "BLENDER",
    href: "https://www.blender.org",
    what: "Model the venue and the architecture of the rig.",
  },
  {
    tool: "CAPTURE",
    href: "https://www.capture.se/",
    what: "Hang the intruments and truss. Channel and patch the fixtures, then record DMX signals and render the video.",
  },
  {
    tool: "ETC EOS",
    href: "https://www.etcconnect.com/eos-software/",
    what: "Program the show in ETC's EOS PC software, connected via network to Capture.",
  },
  {
    tool: "DAVINCI RESOLVE",
    href: "https://www.blackmagicdesign.com/products/davinciresolve",
    what: "Cut and color grade the footage.",
  },
  {
    tool: "YOUTUBE",
    href: SITE.youtube,
    what: "The best shows get published to YouTube.",
  },
];

function videoList(name, videos) {
  return {
    layout: "list",
    label: `${name} (${videos.length})`,
    half: true,
    items: videos.map(({ id, title }) => ({ id, title: showTitle(title) })),
  };
}

function Process() {
  return (
    <Section face="lights" id="path-heading" title="Process">
      <ol className="flex flex-col">
        {STEPS.map((step, index) => (
          <li
            key={step.what}
            className="border-line grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b py-3 last:border-b-0"
          >
            <span className="pixel text-yellow-9">{index + 1}</span>
            <div className="min-w-0">
              <p className="pixel">
                <Action
                  href={step.href}
                  newTab
                  className="text-paper hover:text-yellow-9 underline decoration-1 underline-offset-4"
                >
                  {step.tool}
                  <PixelIcon name="external" className="ml-1.5" />
                </Action>
              </p>
              <p className="text-mute">{step.what}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default function LightshowsPage() {
  return (
    <Frame face="lights" className="flex flex-col gap-y-20 pt-8">
      <PageTitle number={300} title="Lights" face="lights" />
      <RenderMonitor rigs={rigs} />

      <div className="grid gap-x-12 gap-y-14 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <Section face="lights" id="demand-heading" title="Watch the shows">
          <VideoPlayer
            name="lightshows.mp4"
            label="Lightshow"
            groups={[videoList("Shows", shows), videoList("Shorts", shorts)]}
          />
        </Section>
        <Process />
      </div>
    </Frame>
  );
}
