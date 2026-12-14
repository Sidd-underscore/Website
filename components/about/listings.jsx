"use client";

import NextLink from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { FilterKey } from "@/components/site/filters";

const TYPES = {
  CODE: { text: "text-green", color: "green" },
  LIGHTS: { text: "text-yellow", color: "yellow" },
  FILM: { text: "text-magenta", color: "magenta" },
};

const FILTERS = ["ALL", "CODE", "LIGHTS", "FILM"];

const GRID =
  "grid grid-cols-[4.5rem_minmax(0,1fr)_auto] gap-x-4 md:grid-cols-[4rem_5.5rem_minmax(0,1fr)_auto]";

function ListingLine({ item }) {
  const type = TYPES[item.type];
  const body = (
    <>
      <span className="pixel flex flex-col md:contents">
        <span className="text-paper">{item.when}</span>
        <span className={type.text}>{item.type}</span>
      </span>
      <span className="min-w-0">
        <span className="text-paper block font-bold decoration-1 underline-offset-[0.2em] group-hover:underline">
          {item.title}
        </span>
      </span>
      <span className="pixel text-mute text-right">
        {item.page ? `P${item.page}` : ""}
      </span>
    </>
  );

  const grid = cn(GRID, "border-b border-line py-3");

  if (!item.href) return <div className={grid}>{body}</div>;
  return (
    <NextLink
      href={item.href}
      className={cn(grid, "group hover:bg-paper/5 focus-visible:bg-paper/5")}
    >
      {body}
    </NextLink>
  );
}

export function Listings({ items }) {
  const id = useId();
  const [filter, setFilter] = useState("ALL");
  const shown =
    filter === "ALL" ? items : items.filter((item) => item.type === filter);

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <span id={id} className="text-mute text-sm font-bold">
          Type
        </span>
        <div role="group" aria-labelledby={id} className="flex flex-wrap gap-2">
          {FILTERS.map((name) => (
            <FilterKey
              key={name}
              pressed={filter === name}
              color={TYPES[name]?.color ?? "paper"}
              onClick={() => setFilter(name)}
            >
              {name}
            </FilterKey>
          ))}
        </div>
        <p className="text-mute text-sm sm:ml-auto" aria-live="polite">
          Showing {shown.length} of {items.length}
        </p>
      </div>
      <div>
        <div
          className={cn(GRID, "pixel border-edge text-mute border-b pb-1")}
          aria-hidden="true"
        >
          <span className="flex flex-col md:contents">
            <span>WHEN</span>
            <span className="hidden md:block">TYPE</span>
          </span>
          <span>WHAT</span>
          <span className="text-right">PAGE</span>
        </div>
        <ul>
          {shown.map((item) => (
            <li key={item.when + item.title}>
              <ListingLine item={item} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// will anybody ever ever read this? I don't know. But if you do,
