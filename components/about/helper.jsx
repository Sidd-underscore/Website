"use client";

import NextLink from "next/link";
import { useId, useState } from "react";
import { Sprite } from "@/components/ui/sprite";
import { SPRITE } from "@/lib/sprite";
import { cn } from "@/lib/utils";
import { SITE } from "@/data/site.mjs";

const MESSAGE =
  "I love to code, work as a theatrical lighting technician, and make films. Explore my projects and work experience in this explorer or click the buttons below for a full list!";

const LAYERS = ["body", "eyes", "brows"];

const BODY_OFFSET = 6;

// Eyes and brows sit right of the body's center in the sheet; `left` (not
// `translate`, which the brow animation owns) pulls them over its middle.
const FACE_OFFSET = -10;

function HelperFigure({ scale = 1, className }) {
  const [, , cellWidth, cellHeight] = SPRITE["helper-body"];
  const width = `${cellWidth * scale}px`;
  const height = `${cellHeight * scale}px`;
  return (
    <span
      aria-hidden="true"
      className={cn("helper-body relative inline-block shrink-0", className)}
      style={{ width, height }}
    >
      {LAYERS.map((layer) => (
        <Sprite
          key={layer}
          name={`helper-${layer}`}
          width={width}
          height={height}
          className={cn(
            "absolute inset-0",
            layer !== "body" && `helper-${layer}`,
          )}
          style={
            layer === "body"
              ? { translate: `0 ${BODY_OFFSET * scale}px` }
              : { left: `${FACE_OFFSET * scale}px` }
          }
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
          className="win-tip helper-balloon border-ink bg-win-tip text-ink relative mb-10 max-w-76 min-w-0 flex-1 border p-3 pr-7 text-sm leading-snug shadow-[3px_3px_0_var(--color-ink)]"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close the message"
            className="font-pixel text-body-lg hover:bg-ink hover:text-win-tip absolute top-1 right-1 flex size-5 cursor-pointer items-center justify-center leading-none"
          >
            {"×"}
          </button>
          <p>{MESSAGE}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <NextLink
              href="/projects"
              className="win-button pixel px-[1ch] py-px uppercase"
            >
              <span className="block">Projects</span>
            </NextLink>
            <NextLink
              href="/work"
              className="win-button pixel px-[1ch] py-px uppercase"
            >
              <span className="block">Work</span>
            </NextLink>
            <a
              href={SITE.resume}
              className="win-button pixel px-[1ch] py-px uppercase"
            >
              <span className="block">View Resume</span>
            </a>
          </div>

          <span
            aria-hidden="true"
            className="border-l-ink absolute -right-3.25 bottom-3 h-0 w-0 border-y-[7px] border-l-13 border-y-transparent"
          />
          <span
            aria-hidden="true"
            className="border-l-win-tip absolute -right-2.75 bottom-3.25 h-0 w-0 border-y-[6px] border-l-11 border-y-transparent"
          />
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={open ? balloonId : undefined}
        aria-label={
          open
            ? "Sidd's helper (hide the message)"
            : "Sidd's helper (show the message)"
        }
        className="shrink-0 cursor-pointer"
      >
        <HelperFigure scale={2} />
      </button>
    </div>
  );
}
