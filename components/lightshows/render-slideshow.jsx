"use client";

import { RadioGroup } from "radix-ui";
import { useRef, useState } from "react";
import {
  SlideshowControls,
  SlideshowProgress,
  useSlideshow,
} from "@/components/lightshows/slideshow";
import { Section } from "@/components/site/section";
import { Toolbar } from "@/components/site/toolbar";
import { LIFT_ON_HOVER } from "@/components/ui/button";
import { ChoiceChips } from "@/components/ui/choice-chips";
import { Photo } from "@/components/ui/photo";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { cn } from "@/lib/utils";

const TIME_PER_RENDER = 6000;

function RenderThumbnail({ render }) {
  return (
    <RadioGroup.Item
      value={render.src}
      aria-label={render.name.toLowerCase()}
      className={cn(
        LIFT_ON_HOVER,
        "border-edge hover:border-paper data-[state=checked]:border-yellow-9 relative block w-full cursor-pointer border-2",
      )}
    >
      <Photo
        frame={false}
        src={render.src}
        ratio="16 / 9"
        fit={render.isPlot ? "contain" : "cover"}
        sizes="(min-width: 40rem) 12vw, 24vw"
      />
      <RadioGroup.Indicator className="bg-yellow-9 text-ink absolute top-0 left-0 flex size-6 items-center justify-center">
        <PixelIcon name="check" />
      </RadioGroup.Indicator>
      {render.isPlot ? (
        <span className="bg-black-a10 font-pixel text-caption text-cyan-11 absolute inset-x-0 bottom-0 text-center leading-tight">
          PLOT
        </span>
      ) : null}
    </RadioGroup.Item>
  );
}

export function RenderSlideshow({ stages }) {
  const sectionRef = useRef(null);
  const [stageId, setStageId] = useState(stages[0].id);
  const { renders } = stages.find((stage) => stage.id === stageId);
  const slideshow = useSlideshow(renders.length, sectionRef);

  const current = renders[slideshow.index];
  const currentName = current.name.toLowerCase();
  const currentKind = current.isPlot ? "Rig plot" : "Lightshow render";

  function pickStage(id) {
    setStageId(id);
    slideshow.show(0);
  }

  function pickRender(src) {
    slideshow.show(renders.findIndex((render) => render.src === src));
  }

  return (
    <Section
      ref={sectionRef}
      theme="lights"
      id="renders-heading"
      title="Renders"
      {...slideshow.pauseWhileInUse}
    >
      <Toolbar>
        <span id="stage-label" className="pixel text-paper mr-1">
          PICK A STAGE:
        </span>
        <ChoiceChips
          aria-labelledby="stage-label"
          value={stageId}
          onChange={pickStage}
          options={stages.map((stage) => ({
            value: stage.id,
            label: stage.name,
            color: "yellow",
          }))}
        />
        <div className="ml-auto">
          <SlideshowControls
            slideshow={slideshow}
            label="render"
            description={currentName}
          />
        </div>
      </Toolbar>

      <div className="pt-4">
        <SlideshowProgress
          key={current.src}
          running={slideshow.running}
          duration={TIME_PER_RENDER}
          onDone={() => slideshow.step(1)}
        />
        <Photo
          src={current.src}
          alt={`${currentKind}: ${currentName}`}
          ratio="16 / 9"
          fit={current.isPlot ? "contain" : "cover"}
          sizes="100vw"
          eager
          className="mt-4"
        />
        <RadioGroup.Root
          aria-label="Renders of this stage"
          value={current.src}
          onValueChange={pickRender}
          className="grid grid-cols-4 gap-2 pt-4 sm:grid-cols-8"
        >
          {renders.map((render) => (
            <RenderThumbnail key={render.src} render={render} />
          ))}
        </RadioGroup.Root>
      </div>
    </Section>
  );
}
