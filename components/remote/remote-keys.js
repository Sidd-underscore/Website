import { BADGE_PAGES, FIXED_PAGES } from "@/data/pages";

const digitKey = (digit) => ({
  name: `key_${digit}`,
  label: digit,
  tip: digit,
  digit,
});

export const REMOTE_KEYS = [
  { name: "key_power", tip: "Put the remote down" },
  ...BADGE_PAGES.map(({ color, badge, number }) => ({
    name: `key_${color}`,
    tip: `${badge}, page ${number}`,
    page: number,
  })),
  ...[..."123456789"].map(digitKey),
  { name: "key_clr", label: "CLR", tip: "Clear the number" },
  digitKey("0"),
  { name: "key_home", label: "100", tip: "Index, page 100", page: 100 },
  { name: "key_up", label: "P +", tip: "Next page", step: 1 },
  { name: "key_down", label: "P -", tip: "Previous page", step: -1 },
];

const TEXT_FIELD =
  "input:not([type='checkbox']), textarea, select, [contenteditable='true'], [contenteditable='']";

export function typedDigit(event) {
  const hasModifier = event.ctrlKey || event.metaKey || event.altKey;
  const inTextField =
    event.target instanceof Element && event.target.closest(TEXT_FIELD);
  const isDigit = /^[0-9]$/.test(event.key);
  return isDigit && !hasModifier && !inTextField ? event.key : null;
}

export function findKey(name) {
  return REMOTE_KEYS.find((key) => key.name === name);
}

const PAGE_NUMBERS = FIXED_PAGES.map((page) => page.number);

export function neighbourPage(current, step) {
  return step > 0
    ? (PAGE_NUMBERS.find((number) => number > current) ?? PAGE_NUMBERS[0])
    : (PAGE_NUMBERS.findLast((number) => number < current) ??
        PAGE_NUMBERS.at(-1));
}
