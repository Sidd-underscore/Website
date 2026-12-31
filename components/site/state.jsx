"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

export const SiteContext = createContext({ keys: true, toggleKeys() {} });

export function useSite() {
  return useContext(SiteContext);
}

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

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}
