"use client";

import { useRef } from "react";
import {
  FlipControls,
  FlipProgress,
  useAutoFlip,
} from "@/components/site/live";
import { SectionTitle, blockColour } from "@/components/site/text";
import { Photo } from "@/components/ui/photo";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { VideoPlayer } from "@/components/ui/video-player";
import { showTitle } from "@/data/shows";
import { SITE } from "@/data/site.mjs";
import { cn } from "@/lib/utils";

/*
  P300 LIGHTS. The renders flip on a monitor, a contact sheet picks any
  of them, the steps explain how a show is made, and one player carries
  every show.
*/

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

const RENDER_TIME = 6000;

function Monitor({ snapshots }) {
  const rootRef = useRef(null);
  const count = snapshots.length;
  const flip = useAutoFlip(count, rootRef);
  const current = snapshots[flip.index];

  return (
    <section
      ref={rootRef}
      aria-labelledby="monitor-heading"
      className="flex min-w-0 flex-col"
      {...flip.pauseProps}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 pb-3">
        <h2
          id="monitor-heading"
          className="section-title flex items-baseline gap-x-[0.35em]"
        >
          <span
            aria-hidden="true"
            className={cn("inline-block size-[0.5em]", blockColour("yellow"))}
          />
          Renders
        </h2>
        <FlipControls
          label="render"
          index={flip.index}
          count={count}
          holding={flip.holding}
          onStep={flip.step}
          onToggle={flip.toggle}
        />
      </div>
      <FlipProgress
        key={flip.index}
        running={flip.running}
        duration={RENDER_TIME}
        onDone={() => flip.step(1)}
        color="yellow"
      />

      <Photo
        src={current.src}
        alt={`${current.plot ? "Rig plot" : "Lightshow render"}: ${current.name.toLowerCase()}`}
        ratio="16 / 9"
        fit={current.plot ? "contain" : "cover"}
        sizes="(min-width: 64rem) 62vw, 100vw"
        priority
        className="mt-4"
      />
      <p className="pixel flex justify-between gap-x-4 pt-2">
        <span className="text-paper">{current.name}</span>
        <span className="text-mute shrink-0">
          {current.plot ? "RIG PLOT" : "RENDER"}
        </span>
      </p>

      <ul
        aria-label="Every render"
        className="grid grid-cols-4 gap-2 pt-4 sm:grid-cols-7"
      >
        {snapshots.map((snapshot, snapshotIndex) => {
          const active = snapshotIndex === flip.index;
          return (
            <li key={snapshot.src}>
              <button
                type="button"
                aria-pressed={active}
                aria-label={`Show ${snapshot.name.toLowerCase()}`}
                onClick={() => flip.setIndex(snapshotIndex)}
                className={cn(
                  "key-lift relative block w-full cursor-pointer border-2",
                  active ? "border-yellow" : "border-edge hover:border-paper",
                )}
              >
                <Photo
                  frame={false}
                  src={snapshot.src}
                  ratio="16 / 9"
                  fit={snapshot.plot ? "contain" : "cover"}
                  sizes="(min-width: 640px) 9vw, 24vw"
                />
                {snapshot.plot ? (
                  <span className="bg-ink/80 font-pixel text-caption text-cyan absolute inset-x-0 bottom-0 text-center leading-tight">
                    PLOT
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function HowItsMade() {
  return (
    <section
      aria-labelledby="path-heading"
      className="flex min-w-0 flex-col gap-y-4"
    >
      <SectionTitle id="path-heading" title="Process" color="yellow" />
      <ol className="flex flex-col">
        {STEPS.map((step, index) => (
          <li
            key={step.what}
            className="border-line grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b py-3"
          >
            <span className="pixel text-yellow">{index + 1}</span>
            <div className="min-w-0">
              <p className="pixel">
                {step.href ? (
                  <a
                    href={step.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-paper hover:text-yellow inline-flex items-center gap-x-[0.6ch] underline decoration-1 underline-offset-[0.2em]"
                  >
                    {step.tool}
                    <PixelIcon name="external" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="text-paper">{step.tool}</span>
                )}
              </p>
              <p className="text-mute">{step.what}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function OnDemand({ shows, shorts }) {
  const named = (items) =>
    items.map((item) => ({ id: item.id, title: showTitle(item.title) }));
  return (
    <section aria-labelledby="demand-heading" className="flex flex-col gap-y-5">
      <SectionTitle
        id="demand-heading"
        title="Watch the shows"
        color="yellow"
      />
      <VideoPlayer
        name="lightshows.mp4"
        label="Lightshow"
        groups={[
          {
            layout: "list",
            label: `Shows (${shows.length})`,
            half: true,
            items: named(shows),
          },
          {
            layout: "list",
            label: `Shorts (${shorts.length})`,
            half: true,
            items: named(shorts),
          },
        ]}
      />
    </section>
  );
}

export function LightsPage({ snapshots, shows, shorts }) {
  return (
    <>
      <Monitor snapshots={snapshots} />

      <div className="grid gap-x-12 gap-y-14 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <OnDemand shows={shows} shorts={shorts} />

        <HowItsMade />
      </div>
    </>
  );
}
