"use client";

import { useState } from "react";
import { Listing, listingFilter } from "@/components/home/listing";
import { passes } from "@/components/site/filters";
import { Bullets } from "@/components/ui/bullets";
import { EntryLink } from "@/components/ui/link";

export function WorkDetails({ details }) {
  if (typeof details[0] === "object" && details[0]?.title) {
    return (
      <div className="flex flex-col gap-y-3">
        {details.map((group) => (
          <div key={group.title}>
            <p className="text-paper font-bold">{group.title}</p>
            <Bullets items={group.items} />
          </div>
        ))}
      </div>
    );
  }
  return <Bullets items={details} />;
}

export function WorkListings({
  items,
  title,
  intro,
  defaultTypes,
  headingLevel,
  className,
}) {
  const [types, setTypes] = useState(defaultTypes);
  const shown = items.filter((item) => passes(item.types, types));

  return (
    <Listing
      id="work-heading"
      number={600}
      title={title}
      intro={intro}
      headingLevel={headingLevel}
      className={className}
      noun="roles"
      shown={shown.length}
      total={items.length}
      filters={[listingFilter("Type", "types", items, types, setTypes)]}
    >
      <ol className="flex flex-col">
        {shown.map((item) => (
          <li
            key={item.id}
            className="group border-line relative grid gap-x-8 gap-y-3 border-b py-5 last:border-b-0 md:grid-cols-[minmax(0,1fr)_auto]"
          >
            <div className="min-w-0">
              <h3 className="text-title leading-tight font-bold">
                <EntryLink href={"/work/" + item.id}>{item.name}</EntryLink>
              </h3>
              <p className="text-mute">{item.location}</p>
            </div>
            <p className="pixel text-mute flex gap-x-[1.5ch] md:justify-end">
              <span className="text-paper">{item.dates.toUpperCase()}</span>
              <span>P{item.number}</span>
            </p>
            <div className="text-mute max-w-[75ch] md:col-span-2">
              <WorkDetails details={item.details} />
            </div>
          </li>
        ))}
      </ol>
    </Listing>
  );
}
