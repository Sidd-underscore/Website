import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The site's own tokens from app/globals.css, so that `cn` can tell a size
// like text-entry-title from a colour like text-paper.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      font: ["pixel", "poster"],
      text: [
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
    },
  },
});

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function twoDigits(number) {
  return String(number).padStart(2, "0");
}

export function threeDigits(number) {
  return String(number).padStart(3, "0");
}
