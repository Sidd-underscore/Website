"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { TEXT } from "@/lib/colors";
import { FilterKey } from "@/components/site/filters";
import { Toolbar } from "@/components/site/section";
import { Label } from "@/components/site/text";
import { EntryLink } from "@/components/ui/link";

const TYPE_COLOR = { Code: "green", Lights: "yellow", Film: "magenta" };

const FILTERS = ["All", "Code", "Lights", "Film"];

const ROW =
  "grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 md:grid-cols-[4rem_5.5rem_minmax(0,1fr)_auto]";

function TimelineRow({ entry }) {
  return (
    <li
      className={cn(
        ROW,
        "border-line relative border-b py-3",
        entry.href && "group hover:bg-paper/8",
      )}
    >
      <p className="pixel uppercase md:contents">
        <span className="block">{entry.when}</span>
        <span className={cn("block", TEXT[TYPE_COLOR[entry.type]])}>
          {entry.type}
        </span>
      </p>
      <div className="min-w-0">
        <h3 className="text-title leading-tight font-bold">
          {entry.href ? (
            <EntryLink href={entry.href}>{entry.title}</EntryLink>
          ) : (
            entry.title
          )}
        </h3>
        <p className="text-mute">{entry.detail}</p>
      </div>
      <p className="pixel text-mute">{entry.page ? `P${entry.page}` : null}</p>
    </li>
  );
}

export function Timeline({ entries }) {
  const id = useId();
  const [filter, setFilter] = useState("All");
  const shown =
    filter === "All"
      ? entries
      : entries.filter((entry) => entry.type === filter);

  return (
    <>
      <Toolbar>
        <Label id={id}>Type</Label>
        <div role="group" aria-labelledby={id} className="flex flex-wrap gap-2">
          {FILTERS.map((name) => (
            <FilterKey
              key={name}
              pressed={filter === name}
              color={TYPE_COLOR[name] ?? "paper"}
              onClick={() => setFilter(name)}
            >
              {name}
            </FilterKey>
          ))}
        </div>
        <p className="text-mute text-sm sm:ml-auto" aria-live="polite">
          Showing {shown.length} of {entries.length}
        </p>
      </Toolbar>

      <div
        aria-hidden="true"
        className={cn(
          ROW,
          "pixel border-edge text-mute border-b pt-3 pb-1 uppercase",
        )}
      >
        <span>When</span>
        <span className="hidden md:block">Type</span>
        <span>What</span>
        <span>Page</span>
      </div>
      <ol>
        {shown.map((entry) => (
          <TimelineRow key={entry.when + entry.title} entry={entry} />
        ))}
      </ol>
    </>
  );
}
