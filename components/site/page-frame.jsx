import { cn } from "@/lib/utils";

export function PageFrame({ theme, className, ...props }) {
  return (
    <div
      data-theme={theme}
      className={cn("mx-auto w-full px-(--gutter)", className)}
      {...props}
    />
  );
}
