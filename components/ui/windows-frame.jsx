import { PixelIcon } from "@/components/ui/pixel-icon";
import { WINDOWS_BUTTON } from "@/components/ui/windows-button";
import { cn } from "@/lib/utils";

export const WINDOWS_PANEL =
  "bg-windows text-ink shadow-windows-raised focus-dotted-ink focus-inset-4";

const TITLE_BOX =
  "flex h-4.5 w-5 items-center justify-center text-caption leading-none last:ml-0.5";

export function TitleBox({ className, children }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bg-windows text-ink shadow-windows-raised",
        TITLE_BOX,
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TitleButton(props) {
  return (
    <button
      type="button"
      className={cn(WINDOWS_BUTTON, "focus-inset-2", TITLE_BOX)}
      {...props}
    />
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
  icon = <PixelIcon name="camera" />,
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
      {icon}
      {children}
      <span className="flex shrink-0 gap-1">{boxes}</span>
    </div>
  );
}

export function WindowsWell({ as: Tag = "div", className, ...props }) {
  return <Tag className={cn("shadow-windows-sunken", className)} {...props} />;
}

function StatusBar({ cells }) {
  return (
    <div className="pixel text-ink mt-1 flex gap-0.5 normal-case">
      {cells.map((cell, index) => (
        <WindowsWell
          as="span"
          key={index}
          className={cn(
            "min-w-0 truncate px-1.5",
            index === 0 ? "flex-1" : "max-w-max",
          )}
        >
          {cell}
        </WindowsWell>
      ))}
    </div>
  );
}

export function WindowsFrame({
  title,
  icon,
  status,
  toolbar,
  footer,
  children,
  className,
}) {
  return (
    <div className={cn("min-w-0 p-1", className, WINDOWS_PANEL)}>
      <TitleBar icon={icon}>
        <span className="min-w-0 flex-1 truncate uppercase">{title}</span>
      </TitleBar>
      {toolbar}
      <WindowsWell className="bg-paper text-ink mt-1 p-0.5 [--focus-offset:2px]">
        {children}
      </WindowsWell>
      {footer}
      {status ? <StatusBar cells={status} /> : null}
    </div>
  );
}
