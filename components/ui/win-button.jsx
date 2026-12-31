import { cn } from "@/lib/utils";
import { Action } from "@/components/ui/action";

export const WIN_BUTTON =
  "focus-dotted-ink bg-win text-ink shadow-win-raised hover:bg-win-light pressed:bg-win-light pressed:shadow-win-pressed pressed:*:translate-px cursor-pointer hand-none";

export function WinButton({ className, children, ...props }) {
  return (
    <Action
      className={cn(
        WIN_BUTTON,
        "focus-inset-4 flex min-h-8 items-center justify-center px-2.5 py-1",
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-x-2">{children}</span>
    </Action>
  );
}
