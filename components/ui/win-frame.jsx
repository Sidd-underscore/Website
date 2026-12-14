import { cn } from "@/lib/utils";
import { PixelIcon } from "@/components/ui/pixel-icon";

export function fileName(src) {
  const path = typeof src === "string" ? src : (src?.src ?? "");
  const base = path.split("?")[0].split("/").pop() ?? "";
  const parts = base.split(".");
  if (parts.length < 2) return "untitled";
  return `${parts[0]}.${parts[parts.length - 1]}`.toLowerCase();
}

function TitleBoxes() {
  return (
    <span aria-hidden="true" className="flex shrink-0 gap-1">
      {["_", "□", "×"].map((glyph, index) => (
        <span
          key={glyph}
          className={cn(
            "win-raised flex h-[1.05rem] w-[1.2rem] items-center justify-center text-[0.85em] leading-none",
            index === 2 && "ml-0.5",
          )}
        >
          {glyph}
        </span>
      ))}
    </span>
  );
}

export function WinFrame({
  title,
  icon = "camera",
  status,
  toolbar,
  footer,
  className,
  bodyClassName,
  children,
  as: Tag = "figure",
}) {
  return (
    <Tag className={cn("win win-raised block min-w-0 p-1", className)}>
      <div className="pixel bg-blue text-paper flex items-center gap-x-[0.6ch] py-0.5 pr-0.5 pl-[0.5ch]">
        {typeof icon === "string" ? (
          <PixelIcon name={icon} className="shrink-0" />
        ) : (
          icon
        )}
        <span className="min-w-0 flex-1 truncate uppercase">{title}</span>
        <TitleBoxes />
      </div>
      {toolbar}
      <div className={cn("win-sunken bg-ink mt-1 p-0.5", bodyClassName)}>
        {children}
      </div>
      {footer}
      {status ? (
        <div className="pixel text-ink mt-1 flex gap-0.5 normal-case">
          {status.map((cell, index) => (
            <span
              key={index}
              className={cn(
                "win-sunken min-w-0 truncate px-[0.8ch]",
                index === 0 ? "flex-1" : "max-w-max",
              )}
            >
              {cell}
            </span>
          ))}
        </div>
      ) : null}
    </Tag>
  );
}
