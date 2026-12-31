"use client";

import { useState } from "react";
import { Listing, listingFilter } from "@/components/home/listing";
import { passes } from "@/components/site/filters";
import { Action } from "@/components/ui/action";
import { Bullets } from "@/components/ui/bullets";
import { PixelIcon } from "@/components/ui/pixel-icon";

const CATEGORY = {
  award: "AWARD",
  certification: "CERTIFICATION",
  membership: "MEMBER",
};

function ResultLink({ link }) {
  const external = /^https?:/.test(link.url);
  return (
    <Action
      href={link.url}
      newTab={external}
      className="pixel text-accent hover:text-paper inline-flex w-fit items-center gap-x-[0.6ch] hover:underline"
    >
      {link.text.toUpperCase()}
      <PixelIcon name={external ? "external" : "arrow"} />
    </Action>
  );
}

export function ResultsBoard({
  items,
  title = "Achievements",
  intro,
  defaultTypes,
  headingLevel,
  className,
}) {
  const [types, setTypes] = useState(defaultTypes);
  const ItemHeading = headingLevel === "h1" ? "h2" : "h3";
  const shown = items.filter((item) => passes(item.types, types));

  return (
    <Listing
      id="results-heading"
      number={700}
      title={title}
      intro={intro}
      headingLevel={headingLevel}
      className={className}
      noun="results"
      shown={shown.length}
      total={items.length}
      filters={[listingFilter("Type", "types", items, types, setTypes)]}
    >
      <ol className="flex flex-col">
        {shown.map((item) => {
          return (
            <li key={item.id} className="border-line border-b last:border-b-0">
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
                        : (CATEGORY[item.category] ?? CATEGORY.award)}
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
                          className="border-line bg-ink flex flex-row-reverse items-baseline gap-x-3 border px-3 py-1.5"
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

                <div className="grid pt-1 pb-6 lg:grid-cols-[9rem_minmax(0,1fr)] lg:gap-x-6">
                  <div className="flex min-w-0 flex-col gap-y-4 lg:col-start-2">
                    <Bullets
                      items={item.descriptions}
                      className="text-mute gap-y-3 leading-relaxed"
                    />
                    {item.link ? <ResultLink link={item.link} /> : null}
                  </div>
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </Listing>
  );
}
