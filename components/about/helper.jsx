"use client";

import NextLink from "next/link";
import { useId, useState } from "react";
import { Sprite } from "@/components/ui/sprite";
import { SPRITE } from "@/lib/sprite";
import { cn } from "@/lib/utils";
import {SITE} from "@/data/site"
const MESSAGE =
  "I love to code, work as a theatrical lighting technician, and make films. Explore my projects and work experience in this explorer or click the buttons below for a full list!";

const LAYERS = ["body", "eyes", "brows"];

function HelperFigure({ scale = 1, className }) {
  // Sized from the body's cell, so a redrawn sprite only needs lib/sprite.js.
  const [, , cellWidth, cellHeight] = SPRITE["helper-body"];
  const width = `${cellWidth * scale}px`;
  const height = `${cellHeight * scale}px`;
  return (
    <span aria-hidden="true" className={cn("helper-body relative inline-block shrink-0", className)} style={{ width, height }}>
      {LAYERS.map((layer) => (
        <Sprite
          key={layer}
          name={`helper-${layer}`}
          width={width}
          height={height}
          className={cn("absolute inset-0", layer !== "body" && `helper-${layer}`)}
        />
      ))}
    </span>
  );
}

export function Helper({ className }) {
  const [open, setOpen] = useState(true);
  const balloonId = useId();
  return (
    <div className={cn("flex items-end gap-x-3", className)}>
      {open ? (
        <div
          id={balloonId}
          role="note"
          aria-label="A message from Sidd"
          className="win-tip helper-balloon relative mb-10 min-w-0 max-w-76 flex-1 border border-ink bg-win-tip p-3 pr-7 text-sm leading-snug text-ink shadow-[3px_3px_0_var(--color-ink)]"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close the message"
            className="absolute top-1 right-1 flex size-5 cursor-pointer items-center justify-center font-pixel text-body-lg leading-none hover:bg-ink hover:text-win-tip"
          >
            {"×"}
          </button>
          <p>{MESSAGE}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <NextLink href="/projects" className="win-button pixel px-[1ch] py-px uppercase">
              <span className="block">Projects</span>
            </NextLink>
            <NextLink href="/work" className="win-button pixel px-[1ch] py-px uppercase">
              <span className="block">Work</span>
            </NextLink>

            <NextLink href={SITE.resume} className="win-button pixel px-[1ch] py-px uppercase">
              <span className="block">View Resume</span>
            </NextLink>
          </div>

          <span
            aria-hidden="true"
            className="absolute -right-3.25 bottom-3 h-0 w-0 border-y-[7px] border-l-13 border-y-transparent border-l-ink"
          />
          <span
            aria-hidden="true"
            className="absolute -right-2.75 bottom-3.25 h-0 w-0 border-y-[6px] border-l-11 border-y-transparent border-l-win-tip"
          />
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={open ? balloonId : undefined}
        aria-label={open ? "Sidd's helper (hide the message)" : "Sidd's helper (show the message)"}
        className="shrink-0 cursor-pointer"
      >
        {/* Whole-number scales only, so every sprite pixel stays square. */}
        <HelperFigure scale={2} />
      </button>
    </div>
  );
}
