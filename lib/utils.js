import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges multiple class names into a single string.
 *
 * @param {...string} inputs - Class names to merge.
 * @returns {string} The merged class name.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Formats an array of words into a sentence.
 *
 * @param {string[]} array - The array of words to format.
 * @param {string} [separator=", "] - The separator between words.
 * @param {string} [lastSeparator=", and "] - The separator for the last word.
 * @param {boolean} [capitalize=false] - Whether to capitalize the first letter of each word.
 * @returns {string} The formatted sentence.
 */
export function formatArrayIntoSentence(
  array,
  separator = ", ",
  lastSeparator = ", and ",
  capitalize = false,
) {
  if (array.length === 0) return "";

  const conjunctions = [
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
  ];

  const capitalizeWord = (word) => {
    return conjunctions.includes(word.toLowerCase())
      ? word.toLowerCase()
      : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  };

  const capitalizeElement = (element) => {
    return element
      .split(" ")
      .map((word) => capitalizeWord(word))
      .join(" ");
  };

  if (array.length === 1)
    return capitalize ? capitalizeElement(array[0]) : array[0];

  const formattedArray = capitalize
    ? array.map((element) => capitalizeElement(element))
    : array;

  const lastIndex = formattedArray.length - 1;

  return (
    formattedArray.slice(0, lastIndex).join(separator) +
    lastSeparator +
    formattedArray[lastIndex]
  );
}
