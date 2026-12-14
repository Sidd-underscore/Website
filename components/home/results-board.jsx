"use client";

import NextLink from "next/link";
import { useMemo, useState } from "react";
import { PageTitle, SectionTitle } from "@/components/site/text";
import { PixelIcon } from "@/components/ui/pixel-icon";
import {
  FilterBar,
  NothingFound,
  countValues,
} from "@/components/site/filters";

const CATEGORY = {
  award: { label: "AWARD" },
  certification: { label: "CERTIFICATION" },
  membership: { label: "MEMBER" },
};

function ResultLink({ link }) {
  const external = /^https?:/.test(link.url);
  const className =
    "pixel relative z-10 inline-flex w-fit items-center gap-x-[0.6ch] text-accent hover:text-paper hover:underline";
  if (external) {
    return (
      <a href={link.url} target="_blank" rel="noreferrer" className={className}>
        {link.text.toUpperCase()}
        <PixelIcon name="external" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <NextLink href={link.url} className={className}>
      {link.text.toUpperCase()}
      <PixelIcon name="arrow" />
    </NextLink>
  );
}

export function ResultsBoard({
  items,
  title = "Achievements",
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
  const ItemHeading = headingLevel === "h1" ? "h2" : "h3";
  const shown = items.filter(
    (item) =>
      types.length === 0 || item.types.some((type) => types.includes(type)),
  );

  return (
    <section aria-labelledby="results-heading" className={className}>
      <div className="flex flex-col gap-y-5">
        {headingLevel === "h1" ? (
          <PageTitle
            id="results-heading"
            number={700}
            title={title}
            color="paper"
          >
            {intro ? (
              <p className="text-mute max-w-[60ch] text-lg">{intro}</p>
            ) : null}
          </PageTitle>
        ) : (
          <SectionTitle id="results-heading" title={title} color="accent" />
        )}

        <FilterBar
          shown={shown.length}
          total={items.length}
          noun="results"
          onClear={() => setTypes([])}
          filters={[
            {
              label: "Type",
              values: allTypes,
              selected: types,
              counts: countValues(items, "types"),
              onChange: setTypes,
            },
          ]}
        />

        {shown.length === 0 ? (
          <NothingFound what="results" onClear={() => setTypes([])} />
        ) : (
          <ol className="flex flex-col">
            {shown.map((item) => {
              const category = CATEGORY[item.category] ?? CATEGORY.award;
              return (
                <li key={item.id} className="border-line border-b">
                  <details className="group">
                    <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_1.5rem] items-center gap-x-6 gap-y-3 py-5 lg:grid-cols-[9rem_minmax(0,1fr)_auto_1.5rem] [&::-webkit-details-marker]:hidden">
                      <span className="pixel text-mute col-span-2 col-start-1 row-start-1 lg:col-span-1">
                        {item.date.toUpperCase()}
                      </span>

                      <span className="col-start-1 row-start-2 flex min-w-0 flex-col gap-y-1 lg:col-start-2 lg:row-start-1">
                        <ItemHeading className="text-title group-hover:text-accent-hover leading-tight font-bold">
                          {item.name}
                        </ItemHeading>
                        <span className="font-pixel text-caption text-mute text-balance">
                          {item.ranking
                            ? item.ranking.toUpperCase()
                            : category.label}
                        </span>
                      </span>

                      {item.scores.length > 0 ? (
                        <dl
                          aria-label={"Scores for " + item.name}
                          className="col-span-2 col-start-1 row-start-3 flex flex-wrap gap-2 lg:col-span-1 lg:col-start-3 lg:row-start-1"
                        >
                          {item.scores.map((score) => (
                            <div
                              key={score.name}
                              className="border-line flex flex-row-reverse items-baseline gap-x-3 border px-3 py-1.5"
                            >
                              <dt className="text-paper leading-snug">
                                {score.name}{" "}
                                <span className="text-mute">{score.date}</span>
                              </dt>
                              <dd className="pixel text-accent text-title leading-none">
                                {score.score}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}

                      <span
                        aria-hidden="true"
                        className="text-mute group-hover:text-paper col-start-2 row-start-2 flex justify-self-end lg:col-start-4 lg:row-start-1"
                      >
                        <PixelIcon name="down" size={1} />
                      </span>
                    </summary>

                    <div className="grid pb-6 lg:grid-cols-[9rem_minmax(0,1fr)] lg:gap-x-6">
                      <div className="flex min-w-0 flex-col gap-y-4 lg:col-start-2">
                        <ul className="text-mute flex max-w-[68ch] flex-col gap-y-3 leading-relaxed">
                          {item.descriptions.map((description) => (
                            <li
                              key={description}
                              className="grid grid-cols-[1.25rem_minmax(0,1fr)]"
                            >
                              <span
                                aria-hidden="true"
                                className="bg-edge mt-[0.7em] size-1"
                              />
                              <span>{description}</span>
                            </li>
                          ))}
                        </ul>
                        {item.link ? <ResultLink link={item.link} /> : null}
                      </div>
                    </div>
                  </details>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
