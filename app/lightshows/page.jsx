import { RenderSlideshow } from "@/components/lightshows/render-slideshow";
import { PageFrame } from "@/components/site/page-frame";
import { PageTitle } from "@/components/site/page-title";
import { Section } from "@/components/site/section";
import { ButtonOrLink } from "@/components/ui/button-or-link";
import { ROOM_FOR_HAND } from "@/components/ui/link";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { VideoPlayer } from "@/components/ui/video-player";
import { shorts, shows, showTitle } from "@/data/lightshow-videos";
import { SITE } from "@/data/site";
import { stages } from "@/lib/lightshow-stages";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Lightshows",
  description:
    "Lightshows for EDM tracks, designed in Blender, programmed on ETC Eos and rendered in Capture. Watch a show or see renders here.",
};

const PROCESS_STEPS = [
  {
    tool: "BLENDER",
    href: "https://www.blender.org",
    description: "Model the venue and the architecture of the rig.",
  },
  {
    tool: "CAPTURE",
    href: "https://www.capture.se/",
    description:
      "Hang the instruments and truss. Channel and patch the fixtures, then record DMX signals and render the video.",
  },
  {
    tool: "ETC EOS",
    href: "https://www.etcconnect.com/eos-software/",
    description:
      "Program the show in ETC's EOS PC software, connected via network to Capture.",
  },
  {
    tool: "DAVINCI RESOLVE",
    href: "https://www.blackmagicdesign.com/products/davinciresolve",
    description: "Cut and color grade the footage.",
  },
  {
    tool: "YOUTUBE",
    href: SITE.youtube,
    description: "The best shows get published to YouTube.",
  },
];

function videoGroup(name, videos) {
  return {
    layout: "list",
    halfWidth: true,
    label: `${name} (${videos.length})`,
    videos: videos.map(({ id, title }) => ({ id, title: showTitle(title) })),
  };
}

function Process() {
  return (
    <Section theme="lights" id="process-heading" title="Process">
      <ol className="flex flex-col">
        {PROCESS_STEPS.map((step, index) => (
          <li
            key={step.tool}
            className="border-line grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b py-3 last:border-b-0"
          >
            <span className="pixel text-yellow-9">{index + 1}</span>
            <div className="min-w-0">
              <p className="pixel">
                <ButtonOrLink
                  href={step.href}
                  newTab
                  className={cn(
                    ROOM_FOR_HAND,
                    "text-paper hover:text-yellow-9 underline decoration-1 underline-offset-4",
                  )}
                >
                  {step.tool}
                  <PixelIcon name="external" className="ml-1.5" />
                </ButtonOrLink>
              </p>
              <p className="text-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default function LightshowsPage() {
  return (
    <PageFrame theme="lights" className="flex flex-col gap-y-20 pt-8">
      <PageTitle number={300} title="Lights" theme="lights" />
      <RenderSlideshow stages={stages} />

      <div className="grid gap-x-12 gap-y-14 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <Section theme="lights" id="shows-heading" title="Watch the shows">
          <VideoPlayer
            fileName="lightshows.mp4"
            label="Lightshow"
            groups={[videoGroup("Shows", shows), videoGroup("Shorts", shorts)]}
          />
        </Section>
        <Process />
      </div>
    </PageFrame>
  );
}
