"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

/*
  The remote, shared by every page. `keys` says whether typing digits
  anywhere jumps to a page.
*/
export const SiteContext = createContext({ keys: true, toggleKeys() {} });

export function useSite() {
  return useContext(SiteContext);
}

/** True when a key press is going into a text field, not to the remote. */
export function isTyping(event) {
  return (
    event.target instanceof Element &&
    event.target.closest(
      "input, textarea, select, [contenteditable='true'], [contenteditable='']",
    ) !== null
  );
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/** True when the visitor asked for less motion. False during server render. */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}
