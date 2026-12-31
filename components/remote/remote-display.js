import { isPartlyTyped, NUMBER_LENGTH } from "@/components/remote/page-numbers";
import { threeDigits } from "@/lib/utils";

function typedNumber(entry, cursorShown) {
  const cursor = cursorShown ? "_" : " ";
  return (entry + cursor).padEnd(NUMBER_LENGTH, "_");
}

export function displayContent(state, cursorShown) {
  const { entry, searching, currentNumber, directory } = state;

  if (isPartlyTyped(entry)) {
    return {
      number: typedNumber(entry, cursorShown),
      caption: "TUNING",
      color: "--color-indigo-11",
    };
  }

  if (searching !== null) {
    return {
      number: threeDigits(searching),
      caption: "SEARCHING",
      color: "--color-cyan-11",
    };
  }

  const page = directory.find(({ number }) => number === currentNumber);
  return {
    number: threeDigits(currentNumber),
    caption: (page?.title ?? "NO SIGNAL").toUpperCase(),
    color: "--color-indigo-11",
  };
}
