"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";
import { BORDER, FIELD } from "@/lib/colors";
import { Toolbar } from "@/components/site/section";
import { Label } from "@/components/site/text";
import { KEY_LIFT, TextButton } from "@/components/ui/button";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { DropMenu, MenuItem, MenuSeparator } from "@/components/ui/drop-menu";

const CHIP =
  "font-pixel text-caption flex cursor-pointer items-center gap-x-1.5 border-2 px-2 leading-[1.3] uppercase";

function toggleIn(list, value) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

export function FilterKey({ pressed, color, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        CHIP,
        KEY_LIFT,
        pressed
          ? `${BORDER[color]} ${FIELD[color]}`
          : "border-edge bg-ink text-paper hover:border-accent",
      )}
    >
      {pressed ? <PixelIcon name="check" /> : null}
      {children}
    </button>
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
  const on = selected.length;
  return (
    <DropMenu
      label={label}
      buttonClassName={(open) =>
        cn(
          CHIP,
          on
            ? "border-accent bg-ink text-accent"
            : "border-edge bg-ink text-paper hover:border-accent",
          open && "border-paper",
        )
      }
      trigger={(open) => (
        <>
          {label}
          <span aria-hidden="true">{open ? "\u25b4" : "\u25be"}</span>
        </>
      )}
    >
      {Object.entries(counts).map(([value, count]) => (
        <MenuItem
          key={value}
          role="menuitemcheckbox"
          checked={selected.includes(value)}
          detail={count}
          onSelect={() => onChange(toggleIn(selected, value))}
        >
          {value}
        </MenuItem>
      ))}
      {on ? (
        <>
          <MenuSeparator />
          <MenuItem closes onSelect={() => onChange([])}>
            Clear {label.toLowerCase()}
          </MenuItem>
        </>
      ) : null}
    </DropMenu>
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
