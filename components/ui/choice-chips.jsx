"use client";

import { RadioGroup } from "radix-ui";
import { LIFT_ON_HOVER } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { BORDER_COLOR, FILL_COLOR } from "@/lib/colors";
import { cn } from "@/lib/utils";

const UNCHECKED = "border-edge bg-ink text-paper hover:border-accent";

export function ChoiceChips({ value, onChange, options, ...props }) {
  return (
    <RadioGroup.Root
      value={value}
      onValueChange={onChange}
      className="flex flex-wrap gap-2"
      {...props}
    >
      {options.map((option) => {
        const checked = option.value === value;
        const checkedColors = `${BORDER_COLOR[option.color]} ${FILL_COLOR[option.color]}`;
        return (
          <RadioGroup.Item key={option.value} value={option.value} asChild>
            <Chip
              className={cn(LIFT_ON_HOVER, checked ? checkedColors : UNCHECKED)}
            >
              {checked ? <PixelIcon name="check" /> : null}
              {option.label}
            </Chip>
          </RadioGroup.Item>
        );
      })}
    </RadioGroup.Root>
  );
}
