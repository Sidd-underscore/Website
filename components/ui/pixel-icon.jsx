import { Sprite } from "@/components/ui/sprite";
import { PIXEL_ICONS, SPRITE } from "@/lib/sprite";

export function PixelIcon({ name, label, className, size = 0.75 }) {
  if (!PIXEL_ICONS.includes(name)) return null;
  const [, , width, height] = SPRITE[name];
  return (
    <Sprite
      key={name}
      data-icon={name}
      name={name}
      paint="mask"
      label={label}
      width={`${+((size * width) / height).toFixed(4)}em`}
      height={`${size}em`}
      className={className}
    />
  );
}
