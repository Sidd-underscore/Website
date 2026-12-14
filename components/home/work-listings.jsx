"use client";

import NextLink from "next/link";
import { useMemo, useState } from "react";
import { PageTitle, SectionTitle } from "@/components/site/text";
import { FilterBar, NothingFound, countValues } from "@/components/site/filters";

function Bullets({ items }) {
  return (
    <ul className="flex flex-col gap-y-1">
      {items.map((item, index) => (
        <li key={index} className="grid grid-cols-[1rem_minmax(0,1fr)]">
          <span aria-hidden="true" className="mt-[0.62em] size-[5px] bg-edge" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function WorkDetails({ details }) {
  if (typeof details[0] === "object" && details[0]?.title) {
    return (
      <div className="flex flex-col gap-y-3">
        {details.map((group) => (
          <div key={group.title}>
            <p className="font-bold text-paper">{group.title}</p>
            <Bullets items={group.items} />
          </div>
        ))}
      </div>
    );
  }
  return <Bullets items={details} />;
}

/*
  The work list: each role, where and when, and what was done there.
*/
export function WorkListings({
  items,
  title,
  intro,
  defaultTypes,
  headingLevel = "h2",
  className,
}) {
  const allTypes = useMemo(
    () => [...new Set(items.flatMap((item) => item.types))],
    [items],
  );
  const [types, setTypes] = useState(defaultTypes);
  const shown = items.filter(
    (item) => types.length === 0 || item.types.some((type) => types.includes(type)),
  );

  return (
    <section aria-labelledby="work-heading" className={className}>
      <div className="flex flex-col gap-y-5">
        {headingLevel === "h1" ? (
          <PageTitle id="work-heading" number={600} title={title} color="paper">
            {intro ? <p className="max-w-[60ch] text-lg text-mute">{intro}</p> : null}
          </PageTitle>
        ) : (
          <SectionTitle id="work-heading" title={title} color="accent" />
        )}

        <FilterBar
          shown={shown.length}
          total={items.length}
          noun="roles"
          onClear={() => setTypes([])}
          filters={[
            { label: "Type", values: allTypes, selected: types, counts: countValues(items, "types"), onChange: setTypes },
          ]}
        />

        {shown.length === 0 ? (
          <NothingFound what="roles" onClear={() => setTypes([])} />
        ) : (
          <ol className="flex flex-col">
            {shown.map((item) => (
              <li
                key={item.id}
                className="group relative grid gap-x-8 gap-y-3 border-b border-line py-5 first:pt-1 md:grid-cols-[minmax(0,1fr)_auto]"
              >
                <div className="min-w-0">
                  <h3 className="text-title leading-tight font-bold">
                    <NextLink
                      href={"/work/" + item.id}
                      className="decoration-2 underline-offset-[0.15em] group-hover:text-accent-hover group-hover:underline after:absolute after:inset-0 after:content-['']"
                    >
                      {item.name}
                    </NextLink>
                  </h3>
                  <p className="text-mute">{item.location}</p>
                </div>
                <p className="pixel flex gap-x-[1.5ch] text-mute md:justify-end">
                  <span className="text-paper">{item.dates.toUpperCase()}</span>
                  <span>P{item.number}</span>
                </p>
                <div className="max-w-[75ch] md:col-span-2">
                  <WorkDetails details={item.details} />
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
