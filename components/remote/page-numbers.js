import { FIXED_PAGES } from "@/data/pages";

export const NUMBER_LENGTH = 3;

const FIRST_NUMBER = 100;
const LAST_NUMBER = 899;
const SEARCH_STEPS = 9;

const FIXED_NUMBERS = FIXED_PAGES.map((page) => page.number);

export function isPartlyTyped(entry) {
  return entry.length > 0 && entry.length < NUMBER_LENGTH;
}

export function pageNumberAt(pathname, directory) {
  const page = directory.find(({ path }) => path === pathname);
  if (page) return page.number;
  const typed = /^\/(\d{3})$/.exec(pathname);
  return typed ? Number(typed[1]) : 404;
}

export function neighbourPage(current, step) {
  if (step > 0) {
    const next = FIXED_NUMBERS.find((number) => number > current);
    return next ?? FIXED_NUMBERS[0];
  }
  const previous = FIXED_NUMBERS.findLast((number) => number < current);
  return previous ?? FIXED_NUMBERS.at(-1);
}

export function nextNumber(number) {
  return number < LAST_NUMBER ? number + 1 : FIRST_NUMBER;
}

export function searchSequence(from, to) {
  const sequence = [];
  for (let step = 1; step < SEARCH_STEPS; step++) {
    const onTheWay = Math.round(from + ((to - from) * step) / SEARCH_STEPS);
    const jitter = Math.round(Math.sin(step * 12.9898 + to) * 7);
    const number = onTheWay + jitter;
    sequence.push(Math.min(LAST_NUMBER, Math.max(FIRST_NUMBER, number)));
  }
  return [...sequence, to];
}
