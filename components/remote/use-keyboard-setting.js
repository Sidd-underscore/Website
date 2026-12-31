import { useSyncExternalStore } from "react";

const STORAGE_KEY = "sidd-keyboard-tuning";
const CHANGE_EVENT = "sidd-keys";

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

export function useKeyboardSetting() {
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(STORAGE_KEY) !== "off",
    () => true,
  );

  function toggle() {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "off" : "on");
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return [enabled, toggle];
}
