"use client";

import { useId, useState } from "react";
import { Toolbar } from "@/components/site/toolbar";
import { ChoiceChips } from "@/components/ui/choice-chips";
import { Label } from "@/components/ui/label";
import { EntryLink } from "@/components/ui/link";
import { TEXT_COLOR } from "@/lib/colors";
import { cn } from "@/lib/utils";

const FILTERS = [
  { value: "All", label: "All", color: "paper" },
  { value: "Code", label: "Code", color: "green" },
  { value: "Lights", label: "Lights", color: "yellow" },
  { value: "Film", label: "Film", color: "pink" },
];

const COLUMNS =
  "grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 md:grid-cols-[4rem_5.5rem_minmax(0,1fr)_auto]";

function colorOf(type) {
  return FILTERS.find((filter) => filter.value === type).color;
}

function ColumnHeadings() {
  return (
    <div
      aria-hidden="true"
      className={cn(
        COLUMNS,
        "pixel border-edge text-muted border-b pt-3 pb-1 uppercase",
      )}
    >
      <span>When</span>
      <span className="hidden md:block">Type</span>
      <span>What</span>
      <span>Page</span>
    </div>
  );
}

function TimelineRow({ entry }) {
  const { when, type, title, detail, href, page } = entry;
  return (
    <li
      className={cn(
        COLUMNS,
        "border-line relative border-b py-3",
        href && "group hover:bg-row-hover",
      )}
    >
      <p className="pixel uppercase md:contents">
        <span className="block">{when}</span>
        <span className={cn("block", TEXT_COLOR[colorOf(type)])}>{type}</span>
      </p>
      <div className="min-w-0">
        <h3 className="text-entry-title leading-tight font-bold">
          {href ? <EntryLink href={href}>{title}</EntryLink> : title}
        </h3>
        <p className="text-muted">{detail}</p>
      </div>
      <p className="pixel text-muted">{page ? `P${page}` : null}</p>
    </li>
  );
}

export function Timeline({ entries }) {
  const labelId = useId();
  const [selected, setSelected] = useState("All");
  const shown = entries.filter(
    ({ type }) => selected === "All" || type === selected,
  );

  return (
    <>
      <Toolbar>
        <Label id={labelId}>Type</Label>
        <ChoiceChips
          aria-labelledby={labelId}
          value={selected}
          onChange={setSelected}
          options={FILTERS}
        />
        <p className="text-muted text-sm sm:ml-auto" aria-live="polite">
          Showing {shown.length} of {entries.length}
        </p>
      </Toolbar>

      <ColumnHeadings />
      <ol>
        {shown.map((entry) => (
          <TimelineRow key={`${entry.when} ${entry.title}`} entry={entry} />
        ))}
      </ol>
    </>
  );
}
