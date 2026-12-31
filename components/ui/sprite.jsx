import { SHEET_SIZE, SPRITES } from "@/lib/sprites";
import { cn } from "@/lib/utils";

const SHEET_URL = "url(/icons.svg)";

function scaled(length, factor) {
  return `calc(${length} * ${+factor.toFixed(5)})`;
}

export function spriteStyle(name, width, height, paint = "image") {
  const sprite = SPRITES[name];
  const sheetWidth = scaled(width, SHEET_SIZE.width / sprite.width);
  const sheetHeight = scaled(height, SHEET_SIZE.height / sprite.height);
  const left = scaled(width, -sprite.x / sprite.width);
  const top = scaled(height, -sprite.y / sprite.height);

  if (paint === "mask") {
    return {
      width,
      height,
      maskImage: SHEET_URL,
      maskSize: `${sheetWidth} ${sheetHeight}`,
      maskPosition: `${left} ${top}`,
      maskRepeat: "no-repeat",
    };
  }
  return {
    width,
    height,
    backgroundImage: SHEET_URL,
    backgroundSize: `${sheetWidth} ${sheetHeight}`,
    backgroundPosition: `${left} ${top}`,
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
}) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "inline-block shrink-0",
        paint === "mask" &&
          "bg-current [forced-color-adjust:preserve-parent-color]",
        className,
      )}
      style={{ ...spriteStyle(name, width, height, paint), ...style }}
    />
  );
}
