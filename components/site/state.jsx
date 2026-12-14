"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

/*
  The remote, shared by every page. `keys` says whether typing digits
  anywhere jumps to a page. Things that move on their own pause with their
  own buttons, never from here.
*/
const DEFAULT_STATE = {
  keys: true,
  toggleKeys() {},
  openRemote() {},
};

export const SiteContext = createContext(DEFAULT_STATE);

export function useSite() {
  return useContext(SiteContext);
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
