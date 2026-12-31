"use client";

import { RadioGroup } from "radix-ui";
import { useState } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";
import { BORDER, FIELD } from "@/lib/colors";
import { Toolbar } from "@/components/site/section";
import { Label } from "@/components/site/text";
import { KEY_LIFT, TextButton } from "@/components/ui/button";
import { PixelIcon } from "@/components/ui/pixel-icon";
import {
  Menu,
  MenuCheckbox,
  MenuItem,
  MenuSeparator,
} from "@/components/ui/menu";

const CHIP =
  "font-pixel text-caption flex cursor-pointer items-center gap-x-1.5 border-2 px-2 leading-[1.3] uppercase";

function toggleIn(list, value) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

export function ChoiceChips({ value, onChange, options, ...props }) {
  return (
    <RadioGroup.Root
      value={value}
      onValueChange={onChange}
      className="flex flex-wrap gap-2"
      {...props}
    >
      {options.map(({ value: option, label, color }) => (
        <RadioGroup.Item
          key={option}
          value={option}
          className={cn(
            CHIP,
            KEY_LIFT,
            option === value
              ? `${BORDER[color]} ${FIELD[color]}`
              : "border-edge bg-ink text-paper hover:border-accent",
          )}
        >
          <RadioGroup.Indicator className="flex">
            <PixelIcon name="check" />
          </RadioGroup.Indicator>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}

function countValues(items, key) {
  const counts = {};
  for (const item of items) {
    for (const value of item[key]) counts[value] = (counts[value] ?? 0) + 1;
  }
  return counts;
}

export function useFilter(label, key, items, initial) {
  const [selected, setSelected] = useState(initial);
  return {
    label,
    counts: countValues(items, key),
    selected,
    onChange: setSelected,
    allows: (item) =>
      selected.length === 0 ||
      item[key].some((value) => selected.includes(value)),
  };
}

function FilterMenu({ label, counts, selected, onChange }) {
  const active = selected.length > 0;
  return (
    <Menu
      trigger={
        <button
          type="button"
          className={cn(
            CHIP,
            "group data-[state=open]:border-paper",
            active
              ? "border-accent bg-ink text-accent"
              : "border-edge bg-ink text-paper hover:border-accent",
          )}
        >
          {label}
          <span
            aria-hidden="true"
            className="group-data-[state=open]:rotate-180"
          >
            ▾
          </span>
        </button>
      }
    >
      {Object.entries(counts).map(([value, count]) => (
        <MenuCheckbox
          key={value}
          checked={selected.includes(value)}
          detail={count}
          onChange={() => onChange(toggleIn(selected, value))}
        >
          {value}
        </MenuCheckbox>
      ))}
      {active ? (
        <>
          <MenuSeparator />
          <MenuItem onSelect={() => onChange([])}>
            Clear {label.toLowerCase()}
          </MenuItem>
        </>
      ) : null}
    </Menu>
  );
}

export function FilterBar({ ref, filters, shown, total, noun, onClear }) {
  const tags = filters.flatMap((filter) =>
    filter.selected.map((value) => ({
      key: filter.label + value,
      value,
      remove: () => filter.onChange(toggleIn(filter.selected, value)),
    })),
  );

  function removeTag(index) {
    flushSync(tags[index].remove);
    const remaining = ref.current.querySelectorAll("[data-filter-tag]");
    const nextTag = remaining[Math.min(index, remaining.length - 1)];
    (nextTag ?? ref.current.querySelector("button")).focus();
  }

  return (
    <Toolbar ref={ref}>
      <Label className="mr-1">Filter</Label>
      {filters.map((filter) => (
        <FilterMenu key={filter.label} {...filter} />
      ))}
      {tags.length > 0 ? (
        <span aria-hidden="true" className="bg-edge mx-1 h-5 w-px" />
      ) : null}
      {tags.map((tag, index) => (
        <button
          key={tag.key}
          type="button"
          data-filter-tag
          onClick={() => removeTag(index)}
          aria-label={`Remove filter: ${tag.value}`}
          className={cn(
            CHIP,
            KEY_LIFT,
            "border-accent bg-accent text-ink hover:border-fill-hover hover:bg-fill-hover hover:text-fill-hover-text px-1.5",
          )}
        >
          {tag.value}
          <span aria-hidden="true">{"\u00d7"}</span>
        </button>
      ))}
      {tags.length > 1 ? (
        <TextButton onClick={onClear} className="px-1 py-0.5 text-sm">
          Clear all
        </TextButton>
      ) : null}

      <p
        aria-live="polite"
        className="text-mute ml-auto pl-2 text-sm empty:absolute"
      >
        {tags.length > 0
          ? `Currently showing ${shown} of ${total} ${noun}`
          : null}
      </p>
    </Toolbar>
  );
}

export function NothingFound({ onClear, what }) {
  return (
    <p className="text-mute py-6">
      No {what} match these filters.{" "}
      <TextButton onClick={onClear}>Clear filters</TextButton>
    </p>
  );
}
