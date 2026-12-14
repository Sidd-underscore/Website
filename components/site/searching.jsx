"use client";

import { usePathname } from "next/navigation";

export function Searching() {
  const requested = /^\/(\d{3})$/.exec(usePathname())?.[1];

  return (
    <p className="text-body-lg text-center leading-snug">
      There&apos;s no {requested ? "page " + requested : "page at that address"}{" "}
      on this site. It may have moved, or the link has a typo. Type another
      page number or pick one from the directory.
    </p>
  );
}
