import { cn } from "@/lib/utils";
import { spriteStyle } from "@/components/ui/sprite";

/*
  The Y2K marks as themselves: vectors cut from the icon sheet (/icons.svg,
  rows 1 and 2), used as masks so the fill can be the iridescent gradient,
  chrome, or one flat colour. Size them with font-size: a square
  mark is 1em across, a wide one 2em.

  fill="iris" shares one holographic field fixed to the screen, so every mark
  on the page shows a different slice of it and the colours slide as you
  scroll, like a foil sticker tilted under a lamp.
*/

const FILLS = {
  iris: "y2k-iris",
  chrome: "y2k-chrome",
  paper: "bg-paper",
  ink: "bg-ink",
  red: "bg-red",
  green: "bg-green",
  yellow: "bg-yellow",
  blue: "bg-blue",
  magenta: "bg-magenta",
  cyan: "bg-cyan",
};

/** The globe-and-star mark (the sheet's Star Globe), 2em wide by 1em tall. */
export function GlobeMark({ fill = "chrome", alt = "", className, style }) {
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={cn("y2k-mark inline-block shrink-0", FILLS[fill] ?? FILLS.chrome, className)}
      style={{
        ...spriteStyle("StarGlobe", "2em", "1em", "mask"),
        ...style,
      }}
    />
  );
}
