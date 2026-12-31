"use client";

import { Collapsible } from "radix-ui";
import { useRef, useState } from "react";
import { Sprite } from "@/components/ui/sprite";
import { WindowsButton } from "@/components/ui/windows-button";
import { SITE } from "@/data/site";
import { SPRITES } from "@/lib/sprites";
import { cn } from "@/lib/utils";

const MESSAGE =
  "I love to code, work as a theatrical lighting technician, and make films. Explore my projects and work experience in this explorer or click the buttons below for a full list!";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/work", label: "Work" },
  { href: SITE.resume, label: "View Resume" },
];

const FIGURE_WIDTH = `${SPRITES["helper-body"].width * 2}px`;
const FIGURE_HEIGHT = `${SPRITES["helper-body"].height * 2}px`;

const REPEAT_WHILE_POINTED =
  "group-hover:[animation-iteration-count:infinite] group-focus-visible:[animation-iteration-count:infinite]";

const INK_OUTLINE =
  "[filter:drop-shadow(2px_0_0_var(--color-ink))_drop-shadow(-2px_0_0_var(--color-ink))_drop-shadow(0_2px_0_var(--color-ink))_drop-shadow(0_-2px_0_var(--color-ink))]";

const FACE_OVER_BODY = { left: "-20px" };
const EYE_CENTER = "origin-[51%_24%]";

const FIGURE_LAYERS = [
  { sprite: "helper-body", position: { translate: "0 12px" } },
  {
    sprite: "helper-eyes",
    position: FACE_OVER_BODY,
    motion: `motion-safe:animate-helper-eyes ${EYE_CENTER} ${REPEAT_WHILE_POINTED}`,
  },
  {
    sprite: "helper-brows",
    position: FACE_OVER_BODY,
    motion: `motion-safe:animate-helper-brows ${REPEAT_WHILE_POINTED}`,
  },
];

function HelperFigure() {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "motion-safe:animate-helper-bob relative inline-block shrink-0",
        REPEAT_WHILE_POINTED,
        INK_OUTLINE,
      )}
      style={{ width: FIGURE_WIDTH, height: FIGURE_HEIGHT }}
    >
      {FIGURE_LAYERS.map(({ sprite, motion, position }) => (
        <Sprite
          key={sprite}
          name={sprite}
          width={FIGURE_WIDTH}
          height={FIGURE_HEIGHT}
          className={cn("absolute inset-0", motion)}
          style={position}
        />
      ))}
    </span>
  );
}

function BalloonTail() {
  return (
    <>
      <span
        aria-hidden="true"
        className="border-l-ink absolute -right-3.25 bottom-3 h-0 w-0 border-y-[7px] border-l-13 border-y-transparent"
      />
      <span
        aria-hidden="true"
        className="border-l-windows-tooltip absolute -right-2.75 bottom-3.25 h-0 w-0 border-y-[6px] border-l-11 border-y-transparent"
      />
    </>
  );
}

export function DesktopHelper({ className }) {
  const [open, setOpen] = useState(true);
  const figureRef = useRef(null);

  function close() {
    setOpen(false);
    figureRef.current.focus();
  }

  return (
    <Collapsible.Root
      open={open}
      onOpenChange={setOpen}
      className={cn("flex items-end gap-x-3", className)}
    >
      <Collapsible.Content
        role="note"
        aria-label="A message from Sidd"
        className="motion-safe:animate-helper-balloon border-ink bg-windows-tooltip text-ink focus-dotted-ink relative mb-10 max-w-76 min-w-0 flex-1 border p-3 pr-7 text-sm leading-snug shadow-[3px_3px_0_var(--color-ink)]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close the message"
          className="font-pixel text-body-large focus-inset-2 hover:bg-ink hover:text-windows-tooltip absolute top-0.5 right-0.5 flex size-6 cursor-pointer items-center justify-center leading-none"
        >
          ×
        </button>
        <p>{MESSAGE}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {LINKS.map((link) => (
            <WindowsButton
              key={link.href}
              href={link.href}
              className="pixel uppercase"
            >
              {link.label}
            </WindowsButton>
          ))}
        </div>
        <BalloonTail />
      </Collapsible.Content>

      <Collapsible.Trigger
        ref={figureRef}
        aria-label="Message from Sidd's helper"
        className="group shrink-0 cursor-pointer"
      >
        <HelperFigure />
      </Collapsible.Trigger>
    </Collapsible.Root>
  );
}
