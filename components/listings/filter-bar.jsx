import { flushSync } from "react-dom";
import { FilterMenu } from "@/components/listings/filter-menu";
import { Toolbar } from "@/components/site/toolbar";
import { LIFT_ON_HOVER, TextButton } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

function FilterTag({ value, onRemove }) {
  return (
    <Chip
      data-filter-tag
      onClick={onRemove}
      aria-label={`Remove filter: ${value}`}
      className={cn(
        LIFT_ON_HOVER,
        "border-accent bg-accent text-ink hover:border-fill-hover hover:bg-fill-hover hover:text-fill-hover-text px-1.5",
      )}
    >
      {value}
      <span aria-hidden="true">×</span>
    </Chip>
  );
}

export function FilterBar({
  ref,
  filters,
  shownCount,
  totalCount,
  noun,
  onClear,
}) {
  const tags = filters.flatMap((filter) =>
    filter.selected.map((value) => ({ filter, value })),
  );

  function removeTag(index) {
    const { filter, value } = tags[index];
    flushSync(() => filter.toggle(value));

    const remaining = ref.current.querySelectorAll("[data-filter-tag]");
    const nextTag = remaining[Math.min(index, remaining.length - 1)];
    const firstMenu = ref.current.querySelector("button");
    (nextTag ?? firstMenu).focus();
  }

  return (
    <Toolbar ref={ref}>
      <Label className="mr-1">Filter</Label>
      {filters.map((filter) => (
        <FilterMenu key={filter.label} filter={filter} />
      ))}
      {tags.length > 0 ? (
        <span aria-hidden="true" className="bg-edge mx-1 h-5 w-px" />
      ) : null}
      {tags.map(({ filter, value }, index) => (
        <FilterTag
          key={filter.label + value}
          value={value}
          onRemove={() => removeTag(index)}
        />
      ))}
      {tags.length > 1 ? (
        <TextButton onClick={onClear} className="px-1 py-0.5 text-sm">
          Clear all
        </TextButton>
      ) : null}

      <p
        aria-live="polite"
        className="text-muted ml-auto pl-2 text-sm empty:absolute"
      >
        {tags.length > 0
          ? `Currently showing ${shownCount} of ${totalCount} ${noun}`
          : null}
      </p>
    </Toolbar>
  );
}
