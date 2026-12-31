import { Collapsible } from "radix-ui";
import { achievements } from "@/data/achievements";
import { FilteredList } from "@/components/home/listing";
import { Action } from "@/components/ui/action";
import { Bullets } from "@/components/ui/bullets";
import { PixelIcon } from "@/components/ui/pixel-icon";

function latestYear({ date, scores = [] }) {
  const dates = [date, ...scores.map((score) => score.date)];
  return Math.max(...dates.join(" ").match(/\d{4}/g).map(Number));
}

const newestFirst = achievements.toSorted(
  (a, b) => latestYear(b) - latestYear(a),
);

function AchievementLink({ link }) {
  const external = /^https?:/.test(link.url);
  return (
    <Action
      href={link.url}
      newTab={external}
      className="pixel text-accent hover:text-paper w-fit uppercase hover:underline"
    >
      {link.text}
      <PixelIcon name={external ? "external" : "arrow"} className="ml-1.5" />
    </Action>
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
            {name} <span className="text-mute">{date}</span>
          </span>{" "}
          <span className="pixel text-accent text-title leading-none">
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
          <span className="pixel text-mute col-span-2 mb-2 uppercase lg:col-span-1 lg:row-span-2 lg:mb-0">
            {date}
          </span>
          <Heading className="text-title group-hover:text-accent-hover col-start-1 leading-tight font-bold lg:col-start-2 lg:self-end">
            <Collapsible.Trigger className="focus-visible:after:outline-indigo-11 cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2">
              {name}
            </Collapsible.Trigger>
          </Heading>
          <span className="font-pixel text-caption text-mute col-start-1 text-balance uppercase lg:col-start-2 lg:self-start">
            {ranking ?? category}
          </span>
          {scores ? <Scores scores={scores} /> : null}

          <span
            aria-hidden="true"
            className="text-mute group-hover:text-paper col-start-2 row-span-2 row-start-2 flex justify-self-end lg:col-start-4 lg:row-start-1"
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
              className="text-mute gap-y-3 leading-relaxed"
            />
            {link ? <AchievementLink link={link} /> : null}
          </div>
        </Collapsible.Content>
      </li>
    </Collapsible.Root>
  );
}

export function Achievements({ face, types = [], headingLevel = "h2" }) {
  return (
    <FilteredList
      face={face}
      id="results-heading"
      number={700}
      title="Achievements"
      noun="results"
      headingLevel={headingLevel}
      types={types}
      entries={newestFirst.map((achievement) => ({
        types: achievement.type,
        row: (
          <AchievementRow
            key={achievement.id}
            achievement={achievement}
            heading={headingLevel === "h1" ? "h2" : "h3"}
          />
        ),
      }))}
    />
  );
}
