import { CollapsibleRow, RowLink } from "@/components/listings/collapsible-row";
import { FilteredList } from "@/components/listings/listing";
import { Bullets } from "@/components/ui/bullets";
import { achievements } from "@/data/achievements";

function latestYear({ date, scores = [] }) {
  const dates = [date, ...scores.map((score) => score.date)];
  return Math.max(...dates.join(" ").match(/\d{4}/g).map(Number));
}

const newestFirst = achievements.toSorted(
  (first, second) => latestYear(second) - latestYear(first),
);

function Scores({ scores }) {
  return (
    <span className="col-span-2 col-start-1 mt-2 flex flex-wrap gap-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:mt-0">
      {scores.map(({ name, date, score }) => (
        <span
          key={name}
          className="border-line bg-ink flex flex-row-reverse items-baseline gap-x-3 border px-3 py-1.5"
        >
          <span className="text-paper leading-snug">
            {name} <span className="text-muted">{date}</span>
          </span>{" "}
          <span className="pixel text-accent text-entry-title leading-none">
            {score}
          </span>
        </span>
      ))}
    </span>
  );
}

function AchievementRow({ achievement, heading }) {
  const { name, date, ranking, category, scores, descriptions, link } =
    achievement;
  return (
    <CollapsibleRow
      date={date}
      title={name}
      subtitle={ranking ?? category}
      heading={heading}
      aside={scores ? <Scores scores={scores} /> : null}
    >
      <Bullets items={descriptions} className="gap-y-3" />
      {link ? <RowLink href={link.url}>{link.text}</RowLink> : null}
    </CollapsibleRow>
  );
}

export function Achievements({ types = [], headingLevel = "h2", ...listing }) {
  const rowHeading = headingLevel === "h1" ? "h2" : "h3";
  const entries = newestFirst.map((achievement) => ({
    types: achievement.types,
    row: (
      <AchievementRow
        key={achievement.id}
        achievement={achievement}
        heading={rowHeading}
      />
    ),
  }));

  return (
    <FilteredList
      {...listing}
      id="achievements-heading"
      number={700}
      title="Achievements"
      noun="results"
      headingLevel={headingLevel}
      types={types}
      entries={entries}
    />
  );
}
