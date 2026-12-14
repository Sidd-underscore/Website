"use client";

import { cn } from "@/lib/utils";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { DropMenu, MenuItem, MenuSeparator } from "@/components/ui/drop-menu";

const ACTIVE = {
  green: "border-green bg-green text-ink",
  yellow: "border-yellow bg-yellow text-ink",
  cyan: "border-cyan bg-cyan text-ink",
  magenta: "border-magenta bg-magenta text-ink",
  red: "border-red bg-red text-ink",
  paper: "border-paper bg-paper text-ink",
  accent: "border-accent bg-accent text-ink",
};

function toggleIn(list, value) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

export function FilterKey({ pressed, color = "accent", onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "key-lift font-pixel text-body-lg flex cursor-pointer items-center gap-x-[0.5ch] border-2 px-[0.8ch] leading-[1.3] uppercase",
        pressed
          ? (ACTIVE[color] ?? ACTIVE.paper)
          : "border-edge text-paper hover:border-accent",
      )}
    >
      {pressed ? <PixelIcon name="check" /> : null}
      {children}
    </button>
  );
}

/** Every value under `key` (an array field), in the order they first appear. */
export function allValues(items, key) {
  return [...new Set(items.flatMap((item) => item[key]))];
}

/** Whether an item's values pass a filter: nothing picked, or any of them picked. */
export function passes(values, selected) {
  return selected.length === 0 || values.some((value) => selected.includes(value));
}

/** How many items carry each value under `key` (an array field). */
export function countValues(items, key) {
  const counts = {};
  for (const item of items) {
    for (const value of item[key] ?? [])
      counts[value] = (counts[value] ?? 0) + 1;
  }
  return counts;
}

/*
  One filter as a key that drops the site's menu: every value with a tick
  when it's on and how many entries carry it. Picking one toggles it and
  leaves the menu open, so several can be picked.
*/
function FilterMenu({ label, values, selected, counts, onChange }) {
  const on = selected.length;
  return (
    <DropMenu
      label={label}
      buttonClassName={(open) =>
        cn(
          "font-pixel text-body-lg flex cursor-pointer items-center gap-x-[0.6ch] border-2 px-[0.8ch] leading-[1.3] uppercase",
          on
            ? "border-accent text-accent"
            : "border-edge text-paper hover:border-accent",
          open && "bg-paper/10",
        )
      }
      trigger={(open) => (
        <>
          {label}
          {on ? (
            <span className="bg-accent text-ink px-[0.4ch]">{on}</span>
          ) : null}
          <span aria-hidden="true">{open ? "\u25b4" : "\u25be"}</span>
        </>
      )}
    >
      {values.map((value) => (
        <MenuItem
          key={value}
          role="menuitemcheckbox"
          checked={selected.includes(value)}
          detail={counts?.[value]}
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

/**
 * The filters for a list, on one line: a key per filter that drops its
 * menu, a tag for each value that's on (press it to take it off), "Clear"
 * when anything is, and how many entries show. Nothing is laid out until
 * it's asked for.
 *
 * `filters` is a list of { label, values, selected, counts, onChange }.
 */
export function FilterBar({
  filters,
  shown,
  total,
  noun = "entries",
  onClear,
}) {
  // A tag per value that's on, except that a filter with more than two on
  // gets one tag for the lot ("BUILT WITH: 5"), so the line stays short.
  const tags = filters.flatMap((filter) =>
    filter.selected.length > 2
      ? [
          {
            key: filter.label,
            text: `${filter.label}: ${filter.selected.length}`,
            label: `Clear the ${filter.label.toLowerCase()} filter`,
            remove: () => filter.onChange([]),
          },
        ]
      : filter.selected.map((value) => ({
          key: filter.label + value,
          text: value,
          label: `Remove filter: ${value}`,
          remove: () =>
            filter.onChange(filter.selected.filter((item) => item !== value)),
        })),
  );
  return (
    <div className="border-line flex flex-wrap items-center gap-x-2 gap-y-2 border-y py-2">
      <span className="text-mute mr-1 text-sm font-bold">Filter</span>
      {filters.map((filter) => (
        <FilterMenu key={filter.label} {...filter} />
      ))}
      {tags.length > 0 ? (
        <span aria-hidden="true" className="bg-line mx-1 h-5 w-px" />
      ) : null}
      {tags.map((tag) => (
        <button
          key={tag.key}
          type="button"
          onClick={tag.remove}
          aria-label={tag.label}
          className="key-lift border-accent bg-accent font-pixel text-body-lg text-ink hover:border-accent-hover hover:bg-accent-hover flex cursor-pointer items-center gap-x-[0.6ch] border-2 px-[0.6ch] leading-[1.3] uppercase"
        >
          {tag.text}
          <span aria-hidden="true">{"\u00d7"}</span>
        </button>
      ))}
      {tags.length > 1 ? (
        <button
          type="button"
          onClick={onClear}
          className="text-paper hover:text-accent-hover cursor-pointer text-sm underline decoration-1 underline-offset-[0.2em]"
        >
          Clear all
        </button>
      ) : null}
      <p aria-live="polite" className="text-mute ml-auto pl-2 text-sm">
        Showing {shown} of {total} {noun}
      </p>
    </div>
  );
}

/** What an empty filter result says, with a way back. */
export function NothingFound({ onClear, what = "entries" }) {
  return (
    <p className="text-mute py-6">
      No {what} match these filters.{" "}
      <button
        type="button"
        onClick={onClear}
        className="text-paper hover:text-accent-hover cursor-pointer underline decoration-1 underline-offset-[0.2em]"
      >
        Clear filters
      </button>
    </p>
  );
}
