import { cn } from "@/lib/utils";

export function Caption({ as: Tag = "p", className, ...props }) {
  return (
    <Tag
      className={cn(
        "not-prose font-pixel text-caption text-muted mt-2.5 mb-8 leading-[1.3]",
        className,
      )}
      {...props}
    />
  );
}

export function AltTextCaption({ children }) {
  return (
    <Caption aria-hidden="true" className="mb-0">
      {children}
    </Caption>
  );
}
