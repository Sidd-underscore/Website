import { cn } from "@/lib/utils";
import { PixelIcon } from "@/components/ui/pixel-icon";

/** A picture's file name from its path, without the hash Next adds to it. */
export function fileName(src) {
  const path = typeof src === "string" ? src : (src?.src ?? "");
  const base = path.split("?")[0].split("/").pop() ?? "";
  const parts = base.split(".");
  if (parts.length < 2) return "untitled";
  return `${parts[0]}.${parts[parts.length - 1]}`.toLowerCase();
}

/* The title bar's three boxes, drawn but not live: only remote.exe's close
   box does anything. */
function TitleBoxes() {
  return (
    <span aria-hidden="true" className="flex shrink-0 gap-[2px]">
      {["_", "□", "×"].map((glyph, index) => (
        <span
          key={glyph}
          className={cn(
            "win-raised flex h-[1.05rem] w-[1.2rem] items-center justify-center text-[0.85em] leading-none",
            index === 2 && "ml-[2px]",
          )}
        >
          {glyph}
        </span>
      ))}
    </span>
  );
}

/**
 * A picture shown as a little Windows 98 program: a silver window with a
 * blue title bar naming the file and the program, the picture sunk into
 * the face, room for controls on the silver above it (`toolbar`) or below it
 * (`footer`), and an optional status bar of sunken cells underneath. `icon`
 * is a pixel icon's name or any small drawing.
 */
export function WinFrame({ title, icon = "camera", status, toolbar, footer, className, bodyClassName, children, as: Tag = "figure" }) {
  return (
    <Tag className={cn("win win-raised block min-w-0 p-[3px]", className)}>
      <div className="pixel flex items-center gap-x-[0.6ch] bg-blue py-[2px] pr-[2px] pl-[0.5ch] text-paper">
        {typeof icon === "string" ? <PixelIcon name={icon} className="shrink-0" /> : icon}
        <span className="min-w-0 flex-1 truncate uppercase">{title}</span>
        <TitleBoxes />
      </div>
      {toolbar}
      <div className={cn("win-sunken mt-[3px] bg-ink p-[2px]", bodyClassName)}>{children}</div>
      {footer}
      {status ? (
        <div className="pixel mt-[3px] flex gap-[2px] text-ink normal-case">
          {status.map((cell, index) => (
            <span
              key={index}
              className={cn("win-sunken min-w-0 truncate px-[0.8ch]", index === 0 ? "flex-1" : "max-w-max")}
            >
              {cell}
            </span>
          ))}
        </div>
      ) : null}
    </Tag>
  );
}
