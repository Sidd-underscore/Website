"use client";

import { useId, useState } from "react";
import { Sprite } from "@/components/ui/sprite";
import { WinButton } from "@/components/ui/win-button";
import { SPRITE } from "@/lib/sprite";
import { cn } from "@/lib/utils";
import { SITE } from "@/data/site.mjs";

const MESSAGE =
  "I love to code, work as a theatrical lighting technician, and make films. Explore my projects and work experience in this explorer or click the buttons below for a full list!";

const LAYERS = [
  { name: "helper-body" },
  {
    // The origin is the middle of the eyes, so a blink closes in place.
    name: "helper-eyes",
    motion: "origin-[51%_24%] motion-safe:animate-helper-eyes",
  },
  { name: "helper-brows", motion: "motion-safe:animate-helper-brows" },
];

// Sidd's helper is white, so on the window's white it needs an ink edge.
const INK_EDGE =
  "[filter:drop-shadow(2px_0_0_var(--color-ink))_drop-shadow(-2px_0_0_var(--color-ink))_drop-shadow(0_2px_0_var(--color-ink))_drop-shadow(0_-2px_0_var(--color-ink))]";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/work", label: "Work" },
  { href: SITE.resume, label: "View Resume" },
];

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
      className={cn(
        "motion-safe:animate-helper-bob relative inline-block shrink-0",
        INK_EDGE,
        className,
      )}
      style={{ width, height }}
    >
      {LAYERS.map(({ name, motion }) => (
        <Sprite
          key={name}
          name={name}
          width={width}
          height={height}
          className={cn("absolute inset-0", motion)}
          style={
            name === "helper-body"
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
          className="motion-safe:animate-helper-balloon border-ink bg-win-tip text-ink focus-dotted-ink relative mb-10 max-w-76 min-w-0 flex-1 border p-3 pr-7 text-sm leading-snug shadow-[3px_3px_0_black]"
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
            {LINKS.map((link) => (
              <WinButton
                key={link.href}
                href={link.href}
                className="pixel px-[1ch] py-px uppercase"
              >
                <span className="block">{link.label}</span>
              </WinButton>
            ))}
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
