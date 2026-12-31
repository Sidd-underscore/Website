import { ButtonOrLink } from "@/components/ui/button-or-link";
import { cn } from "@/lib/utils";

export const WINDOWS_BUTTON =
  "focus-dotted-ink bg-windows text-ink shadow-windows-raised hover:bg-windows-light pressed:bg-windows-light pressed:shadow-windows-pressed pressed:*:translate-px cursor-pointer hand-none";

export function WindowsButton({ className, children, ...props }) {
  return (
    <ButtonOrLink
      className={cn(
        WINDOWS_BUTTON,
        "focus-inset-4 flex min-h-8 items-center justify-center px-2.5 py-1",
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-x-2">{children}</span>
    </ButtonOrLink>
  );
}
