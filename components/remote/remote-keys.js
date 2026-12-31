import { BADGE_PAGES } from "@/data/pages";

export const POWER_KEY = "key_power";
export const CLEAR_KEY = "key_clr";

export function digitKeyName(digit) {
  return `key_${digit}`;
}

function digitKey(digit) {
  return {
    name: digitKeyName(digit),
    printed: digit,
    description: digit,
    digit,
  };
}

export const REMOTE_KEYS = [
  { name: POWER_KEY, description: "Put the remote down" },
  ...BADGE_PAGES.map(({ color, badge, number }) => ({
    name: `key_${color}`,
    description: `${badge}, page ${number}`,
    page: number,
  })),
  ...[..."123456789"].map(digitKey),
  { name: CLEAR_KEY, printed: "CLR", description: "Clear the number" },
  digitKey("0"),
  {
    name: "key_home",
    printed: "100",
    description: "Index, page 100",
    page: 100,
  },
  { name: "key_up", printed: "P +", description: "Next page", step: 1 },
  { name: "key_down", printed: "P -", description: "Previous page", step: -1 },
];

export function findKey(name) {
  return REMOTE_KEYS.find((key) => key.name === name);
}

const TEXT_FIELD =
  "input:not([type='checkbox']), textarea, select, [contenteditable='true'], [contenteditable='']";

export function typedDigit(event) {
  const hasModifier = event.ctrlKey || event.metaKey || event.altKey;
  const inTextField =
    event.target instanceof Element && event.target.closest(TEXT_FIELD);
  const isDigit = /^[0-9]$/.test(event.key);
  return isDigit && !hasModifier && !inTextField ? event.key : null;
}
