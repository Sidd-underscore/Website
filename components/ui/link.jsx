import NextLink from "next/link";
import { cn } from "@/lib/utils";

export function Link({ className, ...props }) {
  return (
    <NextLink
      className={cn(
        "text-cyan hover:bg-cyan hover:text-ink focus-visible:bg-cyan focus-visible:text-ink underline decoration-2 underline-offset-[0.2em] hover:no-underline",
        className,
      )}
      {...props}
    />
  );
}

export function EntryLink({ className, ...props }) {
  return (
    <NextLink
      className={cn(
        "group-hover:text-accent-hover decoration-2 underline-offset-[0.15em] group-hover:underline after:absolute after:inset-0 after:content-['']",
        className,
      )}
      {...props}
    />
  );
}
