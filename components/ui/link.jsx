"use client";

import NextLink from "next/link";
import { cn } from "@/lib/utils";

/** An inline link: cyan and underlined, inverting to a cyan field on hover. */
export function Link({ className, children, href, ...props }) {
  return (
    <NextLink
      className={cn(
        "text-cyan underline decoration-2 underline-offset-[0.2em] hover:bg-cyan hover:text-ink hover:no-underline focus-visible:bg-cyan focus-visible:text-ink",
        className,
      )}
      href={href}
      {...props}
    >
      {children}
    </NextLink>
  );
}
