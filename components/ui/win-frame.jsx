import { cn } from "@/lib/utils";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WIN_BUTTON } from "@/components/ui/win-button";

export const WIN_PANEL =
  "bg-win text-ink shadow-win-raised focus-dotted-ink focus-inset-4";

export function fileName(src) {
  const path = typeof src === "string" ? src : (src?.src ?? "");
  const base = path.split("?")[0].split("/").pop() ?? "";
  const parts = base.split(".");
  if (parts.length < 2) return "untitled";
  return `${parts[0]}.${parts[parts.length - 1]}`.toLowerCase();
}

export function TitleBox({ onClick, className, children }) {
  const shape =
    "flex h-[1.05rem] w-[1.2rem] items-center justify-center text-[0.85em] leading-none last:ml-0.5";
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
      className={cn(WIN_BUTTON, shape, className)}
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
        "pixel bg-blue text-paper flex items-center gap-x-[0.6ch] py-0.5 pr-0.5 pl-[0.5ch]",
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
            "min-w-0 truncate px-[0.8ch]",
            index === 0 ? "flex-1" : "max-w-max",
          )}
        >
          {cell}
        </WinWell>
      ))}
    </div>
  );
}

export function WinFrame({
  title,
  icon,
  status,
  toolbar,
  footer,
  className,
  children,
  as: Tag = "figure",
}) {
  return (
    <Tag className={cn("block min-w-0 p-1", WIN_PANEL, className)}>
      <TitleBar icon={icon}>
        <span className="min-w-0 flex-1 truncate uppercase">{title}</span>
      </TitleBar>
      {toolbar}
      <WinWell className="bg-paper text-ink mt-1 p-0.5 [--focus-offset:2px]">
        {children}
      </WinWell>
      {footer}
      {status ? <StatusBar cells={status} /> : null}
    </Tag>
  );
}
