import { FIXED_PAGES } from "@/data/pages";
import { Section } from "@/components/site/section";
import { Intro, PageTitle } from "@/components/site/text";
import {
  FilterBar,
  NothingFound,
  allValues,
  countValues,
} from "@/components/site/filters";


export function listingFilter(label, key, items, selected, onChange) {
  return {
    label,
    values: allValues(items, key),
    selected,
    counts: countValues(items, key),
    onChange,
  };
}
export function Listing({
  id,
  number,
  title,
  intro,
  color = "paper",
  headingLevel = "h2",
  noun,
  filters,
  shown,
  total,
  children,
  ...props
}) {
  const clear = () => filters.forEach((filter) => filter.onChange([]));
  const list = (
    <>
      <FilterBar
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
      >
        {intro ? <Intro className="max-w-[60ch]">{intro}</Intro> : null}
      </PageTitle>
      {list}
    </section>
  );
}
