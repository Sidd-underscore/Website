import { cn } from "@/lib/utils";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WIN_BUTTON } from "@/components/ui/win-button";

export const WIN_PANEL =
  "bg-win text-ink shadow-win-raised focus-dotted-ink focus-inset-4";

export function TitleBox({ onClick, className, children }) {
  const shape =
    "flex h-4.5 w-5 items-center justify-center text-caption leading-none last:ml-0.5";
  if (!onClick) {
    return (
      <span
        aria-hidden="true"
        className={cn("bg-win text-ink shadow-win-raised", shape, className)}
      >
        {children}
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(WIN_BUTTON, "focus-inset-2", shape, className)}
    >
      {children}
    </button>
  );
}

const DECORATIVE_BOXES = (
  <>
    <TitleBox>_</TitleBox>
    <TitleBox>□</TitleBox>
    <TitleBox>×</TitleBox>
  </>
);

export function TitleBar({
  icon = "camera",
  boxes = DECORATIVE_BOXES,
  className,
  children,
}) {
  return (
    <div
      className={cn(
        "pixel bg-indigo-9 text-paper flex items-center gap-x-1.5 py-0.5 pr-0.5 pl-1",
        className,
      )}
    >
      {typeof icon === "string" ? <PixelIcon name={icon} /> : icon}
      {children}
      <span className="flex shrink-0 gap-1">{boxes}</span>
    </div>
  );
}

export function WinWell({ as: Tag = "div", className, ...props }) {
  return <Tag className={cn("shadow-win-sunken", className)} {...props} />;
}

function StatusBar({ cells }) {
  return (
    <div className="pixel text-ink mt-1 flex gap-0.5 normal-case">
      {cells.map((cell, index) => (
        <WinWell
          as="span"
          key={index}
          className={cn(
            "min-w-0 truncate px-1.5",
            index === 0 ? "flex-1" : "max-w-max",
          )}
        >
          {cell}
        </WinWell>
      ))}
    </div>
  );
}

export function WinFrame({ title, icon, status, toolbar, footer, children }) {
  return (
    <div className={cn("min-w-0 p-1", WIN_PANEL)}>
      <TitleBar icon={icon}>
        <span className="min-w-0 flex-1 truncate uppercase">{title}</span>
      </TitleBar>
      {toolbar}
      <WinWell className="bg-paper text-ink mt-1 p-0.5 [--focus-offset:2px]">
        {children}
      </WinWell>
      {footer}
      {status ? <StatusBar cells={status} /> : null}
    </div>
  );
}
