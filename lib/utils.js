import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The site's own tokens from app/globals.css, so that `cn` can tell a size
// like text-title from a colour like text-paper.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      font: ["pixel", "poster"],
      text: ["caption", "body-lg", "title", "lede"],
      shadow: ["win-raised", "win-sunken", "win-pressed", "win-etched", "key"],
      ease: ["step"],
    },
  },
});

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const MINOR_WORDS = new Set([
  "and",
  "or",
  "but",
  "nor",
  "for",
  "yet",
  "so",
  "a",
  "an",
  "the",
]);

function titleCase(phrase) {
  return phrase
    .split(" ")
    .map((word) =>
      MINOR_WORDS.has(word.toLowerCase())
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
    )
    .join(" ");
}

export function titleList(words) {
  const titled = words.map(titleCase);
  if (titled.length < 3) return titled.join(" and ");
  return `${titled.slice(0, -1).join(", ")}, and ${titled.at(-1)}`;
}
