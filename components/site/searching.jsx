"use client";

import { usePathname } from "next/navigation";

export function Searching() {
  const pathname = usePathname();

  const requested = /^\/(\d{3})$/.exec(pathname)?.[1];

  return (
    <div className="flex flex-col gap-y-3">
      <p className=" text-body-lg leading-snug text-center">
        There&apos;s no {requested ? "page " + requested : "page at that address"}{" "}
        on this site. It may have moved, or the link has a typo. Type another
        page number or pick one from the directory.
      </p>
    </div>
  );
}
