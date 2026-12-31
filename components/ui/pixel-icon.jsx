import { Sprite } from "@/components/ui/sprite";
import { SPRITES } from "@/lib/sprites";
import { cn } from "@/lib/utils";

const NUDGE =
  "ease-step motion-safe:transition-[translate,rotate] motion-safe:duration-100";

const MOTION = {
  external: `${NUDGE} pointed:translate-x-[2px] pointed:-translate-y-[2px]`,
  arrow: `${NUDGE} pointed:translate-x-[3px]`,
  close: `${NUDGE} pointed:rotate-90`,
  down: NUDGE,
  mail: "motion-safe:pointed:animate-hop",
  check: "motion-safe:animate-wipe-right",
  play: "motion-safe:animate-pop",
  pause: "motion-safe:animate-pop",
};

export function PixelIcon({ name, label, className, size = 0.75 }) {
  const sprite = SPRITES[name];
  const width = (size * sprite.width) / sprite.height;
  return (
    <Sprite
      key={name}
      name={name}
      paint="mask"
      label={label}
      width={`${+width.toFixed(4)}em`}
      height={`${size}em`}
      className={cn(MOTION[name], className)}
    />
  );
}
