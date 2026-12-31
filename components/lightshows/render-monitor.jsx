"use client";

import { RadioGroup } from "radix-ui";
import { useRef, useState } from "react";
import { ChoiceChips } from "@/components/site/filters";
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

  function pickSnapshot(src) {
    flip.setIndex(snapshots.findIndex((snapshot) => snapshot.src === src));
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
        <span id="stage-label" className="pixel text-paper mr-1">
          PICK A STAGE:
        </span>
        <ChoiceChips
          aria-labelledby="stage-label"
          value={rigId}
          onChange={pickRig}
          options={rigs.map(({ id, name }) => ({
            value: id,
            label: name,
            color: "yellow",
          }))}
        />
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

        <RadioGroup.Root
          aria-label="Renders of this stage"
          value={current.src}
          onValueChange={pickSnapshot}
          className="grid grid-cols-4 gap-2 pt-4 sm:grid-cols-8"
        >
          {snapshots.map((snapshot) => (
            <RadioGroup.Item
              key={snapshot.src}
              value={snapshot.src}
              aria-label={snapshot.name.toLowerCase()}
              className={cn(
                KEY_LIFT,
                "border-edge hover:border-paper data-[state=checked]:border-yellow-9 relative block w-full cursor-pointer border-2",
              )}
            >
              <Photo
                frame={false}
                src={snapshot.src}
                ratio="16 / 9"
                fit={snapshot.plot ? "contain" : "cover"}
                sizes="(min-width: 40rem) 12vw, 24vw"
              />
              <RadioGroup.Indicator className="bg-yellow-9 text-ink absolute top-0 left-0 flex size-6 items-center justify-center">
                <PixelIcon name="check" />
              </RadioGroup.Indicator>
              {snapshot.plot ? (
                <span className="bg-black-a10 font-pixel text-caption text-cyan-11 absolute inset-x-0 bottom-0 text-center leading-tight">
                  PLOT
                </span>
              ) : null}
            </RadioGroup.Item>
          ))}
        </RadioGroup.Root>
      </div>
    </Section>
  );
}
