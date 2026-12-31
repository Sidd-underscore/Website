"use client";

import { useRef, useState } from "react";
import { FilterKey } from "@/components/site/filters";
import {
  FlipControls,
  FlipProgress,
  useAutoFlip,
} from "@/components/site/live";
import { Section, Toolbar } from "@/components/site/section";
import { KEY_LIFT } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { cn } from "@/lib/utils";

const RENDER_TIME = 6000;

export function RenderMonitor({ rigs }) {
  const rootRef = useRef(null);
  const [rigId, setRigId] = useState(rigs[0].id);
  const { snapshots } = rigs.find((rig) => rig.id === rigId);
  const count = snapshots.length;
  const flip = useAutoFlip(count, rootRef);
  const current = snapshots[flip.index];
  const currentName = current.name.toLowerCase();

  function pickRig(id) {
    setRigId(id);
    flip.setIndex(0);
  }

  return (
    <Section
      ref={rootRef}
      face="lights"
      id="monitor-heading"
      title="Renders"
      {...flip.pauseProps}
    >
      <Toolbar>
        <div
          role="group"
          aria-labelledby="stage-label"
          className="flex flex-wrap items-center gap-2"
        >
          <span id="stage-label" className="pixel text-paper mr-1">
            PICK A STAGE:
          </span>
          {rigs.map((rig) => (
            <FilterKey
              key={rig.id}
              color="yellow"
              pressed={rig.id === rigId}
              onClick={() => pickRig(rig.id)}
            >
              {rig.name}
            </FilterKey>
          ))}
        </div>
        <div className="ml-auto">
          <FlipControls
            label="render"
            description={currentName}
            running={flip.running}
            index={flip.index}
            count={count}
            holding={flip.holding}
            onStep={flip.step}
            onToggle={flip.toggle}
          />
        </div>
      </Toolbar>
      <div className="pt-4">
        <FlipProgress
          key={`${rigId}-${flip.index}`}
          running={flip.running}
          duration={RENDER_TIME}
          onDone={() => flip.step(1)}
        />

        <Photo
          src={current.src}
          alt={`${current.plot ? "Rig plot" : "Lightshow render"}: ${currentName}`}
          ratio="16 / 9"
          fit={current.plot ? "contain" : "cover"}
          sizes="100vw"
          eager
          className="mt-4"
        />

        <ul
          aria-label="Renders of this stage"
          className="grid grid-cols-4 gap-2 pt-4 sm:grid-cols-8"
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
                    KEY_LIFT,
                    "relative block w-full cursor-pointer border-2",
                    active
                      ? "border-yellow-9"
                      : "border-edge hover:border-paper",
                  )}
                >
                  <Photo
                    frame={false}
                    src={snapshot.src}
                    ratio="16 / 9"
                    fit={snapshot.plot ? "contain" : "cover"}
                    sizes="(min-width: 40rem) 12vw, 24vw"
                  />
                  {active ? (
                    <span className="bg-yellow-9 text-ink absolute top-0 left-0 flex size-6 items-center justify-center">
                      <PixelIcon name="check" />
                    </span>
                  ) : null}
                  {snapshot.plot ? (
                    <span className="bg-black-a10 font-pixel text-caption text-cyan-11 absolute inset-x-0 bottom-0 text-center leading-tight">
                      PLOT
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
