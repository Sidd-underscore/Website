import { cn } from "@/lib/utils";
import { PixelIcon } from "@/components/ui/pixel-icon";

export function CheckMark({ checked, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bg-paper text-ink shadow-win-sunken inline-flex size-4.5 shrink-0 items-center justify-center",
        className,
      )}
    >
      {checked ? <PixelIcon name="check" className="text-sm" /> : null}
    </span>
  );
}
