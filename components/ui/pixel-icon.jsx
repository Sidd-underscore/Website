import { Sprite } from "@/components/ui/sprite";
import { PIXEL_ICONS, SPRITE } from "@/lib/sprite";

/*
  Icons drawn on a pixel grid, so they sit with VT323 and the mosaic stars.
  They live on the icon sheet (/icons.svg, the Figma "Icons" frame), rows 3
  and 4, and are cut out as stencils so they take the text colour.
*/

/**
 * A pixel icon in the current text colour, 0.75em tall by default. Pass
 * `label` when the icon is the only thing saying what a control does.
 * Each one carries its name as data-icon, which globals.css uses to give
 * it a small move of its own; a new name redraws it, so a swap animates.
 */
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
