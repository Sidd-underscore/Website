import { cn } from "@/lib/utils";
import { Action } from "@/components/ui/action";


export const KEY_LIFT =
  "ease-step motion-safe:transition-[translate,box-shadow] motion-safe:duration-100 motion-safe:lifted:-translate-[2px] motion-safe:lifted:shadow-key active:duration-0";

const SOLID = {
  yellow: "border-yellow bg-yellow shadow-yellow",
  green: "border-green bg-green shadow-green",
  red: "border-red bg-red shadow-red",
  blue: "border-blue bg-blue text-paper shadow-blue hover:text-ink",
  cyan: "border-cyan bg-cyan shadow-cyan",
  magenta: "border-magenta bg-magenta shadow-magenta",
  paper:
    "border-paper bg-paper shadow-paper hover:border-yellow hover:bg-yellow",
};

const VARIANTS = {
  solid: "text-ink hover:border-paper hover:bg-paper",
  outline:
    "border-edge text-paper hover:border-paper hover:bg-paper hover:text-ink",
};


export function Button({
  variant = "solid",
  color = "yellow",
  className,
  ...props
}) {
  return (
    <Action
      className={cn(
        "pixel inline-flex w-fit cursor-pointer items-center gap-x-[0.6ch] border-2 px-[1ch] uppercase",
        KEY_LIFT,
        VARIANTS[variant],
        variant === "solid" && (SOLID[color] ?? SOLID.yellow),
        className,
      )}
      {...props}
    />
  );
}


export function TextButton({ className, ...props }) {
  return (
    <Action
      className={cn(
        "text-paper hover:text-accent-hover cursor-pointer underline decoration-1 underline-offset-[0.2em]",
        className,
      )}
      {...props}
    />
  );
}
