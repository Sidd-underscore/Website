import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The site's own tokens from app/globals.css, so that `cn` can tell a size
// like text-title from a colour like text-paper.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      font: ["pixel", "poster"],
      text: [
        "caption",
        "body-lg",
        "title",
        "lede",
        "section",
        "subpage",
        "page",
      ],
      shadow: ["win-raised", "win-sunken", "win-pressed", "win-etched", "key"],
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
