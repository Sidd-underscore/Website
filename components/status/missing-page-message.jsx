"use client";

import { usePathname } from "next/navigation";
import { useHydrated } from "@/lib/hooks";

export function MissingPageMessage() {
  const pathname = usePathname();
  const number = useHydrated() && /^\/(\d{3})$/.exec(pathname)?.[1];

  return (
    <p className="text-body-large text-center leading-snug">
      There&apos;s no {number ? `page ${number}` : "page at that address"} on
      this site. It may have moved, or the link has a typo. Type another page
      number or pick one from the directory.
    </p>
  );
}
