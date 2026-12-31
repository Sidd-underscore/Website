import { cn } from "@/lib/utils";

export function Chip({ className, ...props }) {
  return (
    <button
      type="button"
      className={cn(
        "font-pixel text-caption flex cursor-pointer items-center gap-x-1.5 border-2 px-2 leading-[1.3] uppercase",
        className,
      )}
      {...props}
    />
  );
}
