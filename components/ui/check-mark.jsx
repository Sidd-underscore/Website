import { PixelIcon } from "@/components/ui/pixel-icon";
import { cn } from "@/lib/utils";

export function CheckMark({ checked, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bg-paper text-ink shadow-windows-sunken inline-flex size-4.5 shrink-0 items-center justify-center",
        className,
      )}
    >
      {checked ? <PixelIcon name="check" className="text-sm" /> : null}
    </span>
  );
}
