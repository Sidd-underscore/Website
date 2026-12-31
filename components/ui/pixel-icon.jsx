import { cn } from "@/lib/utils";
import { Sprite } from "@/components/ui/sprite";
import { PIXEL_ICONS, SPRITE } from "@/lib/sprite";

const NUDGE =
  "ease-step motion-safe:transition-[translate,rotate] motion-safe:duration-100";

const MOTION = {
  external: `${NUDGE} pointed:translate-x-[2px] pointed:-translate-y-[2px]`,
  arrow: `${NUDGE} pointed:translate-x-[3px]`,
  close: `${NUDGE} pointed:rotate-90`,
  down: `${NUDGE} pointed:translate-y-[2px] group-open:rotate-180 group-open:pointed:-translate-y-[2px]`,
  mail: "motion-safe:pointed:animate-hop",
  download: "motion-safe:pointed:animate-drop",
  check: "motion-safe:animate-wipe-right",
  play: "motion-safe:animate-pop",
  pause: "motion-safe:animate-pop",
};

export function PixelIcon({ name, label, className, size = 0.75 }) {
  if (!PIXEL_ICONS.includes(name)) return null;
  const [, , width, height] = SPRITE[name];
  return (
    <Sprite
      key={name}
      name={name}
      paint="mask"
      label={label}
      width={`${+((size * width) / height).toFixed(4)}em`}
      height={`${size}em`}
      className={cn(MOTION[name], className)}
    />
  );
}
