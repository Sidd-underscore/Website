"use client";

import { useRef } from "react";
import { FilterBar } from "@/components/listings/filter-bar";
import { useFilter } from "@/components/listings/use-filter";
import { PageTitle } from "@/components/site/page-title";
import { Section } from "@/components/site/section";
import { TextButton } from "@/components/ui/button";
import { FIXED_PAGES } from "@/data/pages";

function NothingFound({ noun, onClear }) {
  return (
    <p className="text-muted py-6">
      No {noun} match these filters.{" "}
      <TextButton onClick={onClear}>Clear filters</TextButton>
    </p>
  );
}

export function Listing({
  id,
  number,
  title,
  color,
  headingLevel,
  noun,
  filters,
  shownCount,
  totalCount,
  children,
  ...props
}) {
  const filterBarRef = useRef(null);

  function clearFilters() {
    filters.forEach((filter) => filter.clear());
    filterBarRef.current.querySelector("button").focus();
  }

  const list = (
    <>
      <FilterBar
        ref={filterBarRef}
        shownCount={shownCount}
        totalCount={totalCount}
        noun={noun}
        filters={filters}
        onClear={clearFilters}
      />
      {shownCount === 0 ? (
        <NothingFound noun={noun} onClear={clearFilters} />
      ) : (
        children
      )}
    </>
  );

  if (headingLevel === "h1") {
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

  const page = FIXED_PAGES.find((entry) => entry.number === number);
  return (
    <Section id={id} title={title} page={page} {...props}>
      {list}
    </Section>
  );
}

export function FilteredList({ entries, types, ...listing }) {
  const filter = useFilter({
    label: "Type",
    field: "types",
    items: entries,
    initial: types,
  });
  const shown = entries.filter(filter.allows);

  return (
    <Listing
      {...listing}
      filters={[filter]}
      shownCount={shown.length}
      totalCount={entries.length}
    >
      <ol className="flex flex-col">{shown.map((entry) => entry.row)}</ol>
    </Listing>
  );
}
