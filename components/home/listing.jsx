"use client";

import { useRef } from "react";
import { FIXED_PAGES } from "@/data/pages";
import { FilterBar, NothingFound, useFilter } from "@/components/site/filters";
import { Section } from "@/components/site/section";
import { PageTitle } from "@/components/site/text";

export function Listing({
  id,
  number,
  title,
  color,
  headingLevel,
  noun,
  filters,
  shown,
  total,
  children,
  ...props
}) {
  const filterBarRef = useRef(null);

  function clear() {
    filters.forEach((filter) => filter.onChange([]));
    filterBarRef.current.querySelector("button").focus();
  }

  const list = (
    <>
      <FilterBar
        ref={filterBarRef}
        shown={shown}
        total={total}
        noun={noun}
        filters={filters}
        onClear={clear}
      />
      {shown === 0 ? <NothingFound what={noun} onClear={clear} /> : children}
    </>
  );

  if (headingLevel !== "h1") {
    const page = FIXED_PAGES.find((entry) => entry.number === number);
    return (
      <Section id={id} title={title} page={page} {...props}>
        {list}
      </Section>
    );
  }
  return (
    <section aria-labelledby={id} {...props}>
      <PageTitle
        id={id}
        number={number}
        title={title}
        color={color}
        className="pb-6"
      />
      {list}
    </section>
  );
}

export function FilteredList({ entries, types, ...listing }) {
  const filter = useFilter("Type", "types", entries, types);
  const shown = entries.filter(filter.allows);

  return (
    <Listing
      {...listing}
      filters={[filter]}
      shown={shown.length}
      total={entries.length}
    >
      <ol className="flex flex-col">{shown.map((entry) => entry.row)}</ol>
    </Listing>
  );
}
