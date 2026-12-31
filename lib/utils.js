import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const TOKENS_FROM_GLOBALS_CSS = {
  font: ["pixel", "poster"],
  text: [
    "small",
    "caption",
    "body-large",
    "entry-title",
    "lead",
    "section-title",
    "subpage-title",
    "page-title",
  ],
  shadow: [
    "windows-raised",
    "windows-sunken",
    "windows-pressed",
    "windows-etched",
    "lift",
  ],
  ease: ["step"],
  spacing: ["hand"],
};

const mergeTailwindClasses = extendTailwindMerge({
  extend: { theme: TOKENS_FROM_GLOBALS_CSS },
});

export function cn(...classNames) {
  return mergeTailwindClasses(clsx(classNames));
}

export function twoDigits(number) {
  return String(number).padStart(2, "0");
}

export function threeDigits(number) {
  return String(number).padStart(3, "0");
}
