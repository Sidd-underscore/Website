import { cn } from "@/lib/utils";
import { Action } from "@/components/ui/action";

export const KEY_LIFT =
  "ease-step motion-safe:transition-[translate,box-shadow] motion-safe:duration-100 motion-safe:lifted:-translate-[2px] motion-safe:lifted:shadow-key active:duration-0";

const SOLID = {
  yellow: "border-yellow-9 bg-yellow-9",
  green: "border-green-11 bg-green-11",
  red: "border-red-9 bg-red-9",
  pink: "border-pink-11 bg-pink-11",
  paper:
    "border-paper bg-paper shadow-indigo-11 hover:border-ink hover:bg-ink hover:text-paper",
};

const VARIANTS = {
  solid: "text-ink hover:border-paper hover:bg-paper",
  outline:
    "border-edge text-paper hover:border-paper hover:bg-paper hover:text-ink",
};

export function Button({ variant = "solid", color, className, ...props }) {
  return (
    <Action
      className={cn(
        "pixel hand-none inline-flex w-fit cursor-pointer items-center gap-x-1.5 border-2 px-2 uppercase",
        KEY_LIFT,
        VARIANTS[variant],
        variant === "solid" && SOLID[color],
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
        "text-paper hover:text-accent-hover cursor-pointer underline decoration-1 underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}
