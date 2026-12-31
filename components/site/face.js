"use client";

import { usePathname } from "next/navigation";

const FACES = {
  "/about": "about",
  "/coding": "code",
  "/lightshows": "lights",
  "/film": "film",
};

export function useFace() {
  return FACES[usePathname()];
}
