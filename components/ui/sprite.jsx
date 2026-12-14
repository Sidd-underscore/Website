import { cn } from "@/lib/utils";
import { SHEET, SPRITE } from "@/lib/sprite";

const SHEET_URL = "url(/icons.svg)";

function times(length, factor) {
  return `calc(${length} * ${+factor.toFixed(5)})`;
}

/** The style that shows one cell at the given size. */
export function spriteStyle(name, width, height, paint = "image") {
  const [x, y, w, h] = SPRITE[name] ?? SPRITE.Sun;
  const size = `${times(width, SHEET[0] / w)} ${times(height, SHEET[1] / h)}`;
  const position = `${times(width, -x / w)} ${times(height, -y / h)}`;
  return paint === "mask"
    ? {
        width,
        height,
        maskImage: SHEET_URL,
        maskSize: size,
        maskPosition: position,
        maskRepeat: "no-repeat",
      }
    : {
        width,
        height,
        backgroundImage: SHEET_URL,
        backgroundSize: size,
        backgroundPosition: position,
        backgroundRepeat: "no-repeat",
      };
}

export function Sprite({
  name,
  width,
  height,
  paint = "image",
  label,
  className,
  style,
  ...props
}) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "inline-block shrink-0",
        paint === "mask" && "bg-current",
        className,
      )}
      style={{ ...spriteStyle(name, width, height, paint), ...style }}
      {...props}
    />
  );
}
