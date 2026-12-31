"use client";

import NextLink from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { TEXT } from "@/lib/colors";
import { FilterKey } from "@/components/site/filters";
import { Toolbar } from "@/components/site/section";
import { Label } from "@/components/site/text";

const TYPE_COLOR = { CODE: "green", LIGHTS: "yellow", FILM: "magenta" };

const FILTERS = ["ALL", "CODE", "LIGHTS", "FILM"];

const GRID =
  "grid grid-cols-[4.5rem_minmax(0,1fr)_auto] gap-x-4 md:grid-cols-[4rem_5.5rem_minmax(0,1fr)_auto]";

function ListingLine({ item }) {
  const body = (
    <>
      <span className="pixel flex flex-col md:contents">
        <span className="text-paper">{item.when}</span>
        <span className={TEXT[TYPE_COLOR[item.type]]}>{item.type}</span>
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

  const grid = cn(GRID, "border-line border-b py-3");

  if (!item.href) return <div className={grid}>{body}</div>;
  return (
    <NextLink
      href={item.href}
      className={cn(grid, "group hover:bg-paper/8 focus-visible:bg-paper/8")}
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
          Showing {shown.length} of {items.length}
        </p>
      </Toolbar>
      <div>
        <div
          className={cn(GRID, "pixel border-edge text-mute border-b pt-3 pb-1")}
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
    </>
  );
}

// will anybody ever ever read this? I don't know. But if you do,
