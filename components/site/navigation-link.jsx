"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";

export function NavigationLink({ href, ...props }) {
  const isCurrent = usePathname() === href;
  return (
    <NextLink
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      {...props}
    />
  );
}
