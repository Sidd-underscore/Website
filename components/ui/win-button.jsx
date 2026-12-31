import { cn } from "@/lib/utils";
import { Action } from "@/components/ui/action";

export const WIN_BUTTON =
  "bg-win text-ink shadow-win-raised hover:bg-win-light pressed:bg-win-light pressed:shadow-win-pressed pressed:*:translate-px cursor-pointer";

export function WinButton({ className, ...props }) {
  return <Action className={cn(WIN_BUTTON, className)} {...props} />;
}
