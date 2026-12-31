import NextLink from "next/link";
import { cn } from "@/lib/utils";

export function Link({ className, ...props }) {
  return (
    <NextLink
      className={cn(
        "text-cyan-11 hover:bg-cyan-9 hover:text-ink focus-visible:bg-cyan-9 focus-visible:text-ink relative underline decoration-2 underline-offset-4 before:absolute before:top-0 before:left-1 before:leading-tight hover:-ml-8 hover:pl-8 hover:no-underline focus-visible:before:content-none",
        className,
      )}
      {...props}
    />
  );
}

export function EntryLink(props) {
  return (
    <NextLink
      className="group-hover:text-accent-hover decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0 after:content-['']"
      {...props}
    />
  );
}
