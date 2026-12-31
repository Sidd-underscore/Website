import { Collapsible } from "radix-ui";
import { FilteredList } from "@/components/listings/listing";
import { Bullets } from "@/components/ui/bullets";
import { ButtonOrLink } from "@/components/ui/button-or-link";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { achievements } from "@/data/achievements";

function latestYear({ date, scores = [] }) {
  const dates = [date, ...scores.map((score) => score.date)];
  return Math.max(...dates.join(" ").match(/\d{4}/g).map(Number));
}

const newestFirst = achievements.toSorted(
  (first, second) => latestYear(second) - latestYear(first),
);

function AchievementLink({ link }) {
  const external = link.url.startsWith("http");
  return (
    <ButtonOrLink
      href={link.url}
      newTab={external}
      className="pixel text-accent hover:text-paper w-fit uppercase hover:underline"
    >
      {link.text}
      <PixelIcon name={external ? "external" : "arrow"} className="ml-1.5" />
    </ButtonOrLink>
  );
}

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

function AchievementRow({ achievement, heading: Heading }) {
  const { name, date, ranking, category, scores, descriptions, link } =
    achievement;
  return (
    <Collapsible.Root asChild>
      <li className="group border-line border-b last:border-b-0">
        <div className="relative grid grid-cols-[minmax(0,1fr)_1.5rem] items-center gap-x-6 gap-y-1 py-5 lg:grid-cols-[9rem_minmax(0,1fr)_auto_1.5rem]">
          <span className="pixel text-muted col-span-2 mb-2 uppercase lg:col-span-1 lg:row-span-2 lg:mb-0">
            {date}
          </span>
          <Heading className="text-entry-title group-hover:text-accent-hover col-start-1 leading-tight font-bold lg:col-start-2 lg:self-end">
            <Collapsible.Trigger className="focus-visible:after:outline-indigo-11 cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2">
              {name}
            </Collapsible.Trigger>
          </Heading>
          <span className="font-pixel text-caption text-muted col-start-1 text-balance uppercase lg:col-start-2 lg:self-start">
            {ranking ?? category}
          </span>
          {scores ? <Scores scores={scores} /> : null}

          <span
            aria-hidden="true"
            className="text-muted group-hover:text-paper col-start-2 row-span-2 row-start-2 flex justify-self-end lg:col-start-4 lg:row-start-1"
          >
            <PixelIcon
              name="down"
              size={1}
              className="group-hover:translate-y-0.5 group-data-[state=open]:rotate-180 group-data-[state=open]:group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        <Collapsible.Content
          forceMount
          className="grid pt-1 pb-6 data-[state=closed]:hidden lg:grid-cols-[9rem_minmax(0,1fr)] lg:gap-x-6"
        >
          <div className="flex min-w-0 flex-col gap-y-4 lg:col-start-2">
            <Bullets
              items={descriptions}
              className="text-muted gap-y-3 leading-relaxed"
            />
            {link ? <AchievementLink link={link} /> : null}
          </div>
        </Collapsible.Content>
      </li>
    </Collapsible.Root>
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
