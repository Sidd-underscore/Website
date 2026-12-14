import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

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
