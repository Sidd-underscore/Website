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
      className="pixel text-accent hover:text-paper inline-flex w-fit items-center gap-x-[0.6ch] hover:underline"
    >
      {link.text.toUpperCase()}
      <PixelIcon name={external ? "external" : "arrow"} />
    </Action>
  );
}

function Scores({ name, scores }) {
  return (
    <dl
      aria-label={"Scores for " + name}
      className="col-span-2 col-start-1 row-start-3 flex flex-wrap gap-2 lg:col-span-1 lg:col-start-3 lg:row-start-1"
    >
      {scores.map((score) => (
        <div
          key={score.name}
          className="border-line bg-ink flex flex-row-reverse items-baseline gap-x-3 border px-3 py-1.5"
        >
          <dt className="text-paper leading-snug">
            {score.name} <span className="text-mute">{score.date}</span>
          </dt>
          <dd className="pixel text-accent text-title leading-none">
            {score.score}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function AchievementRow({ achievement, heading: Heading }) {
  const { name, date, ranking, category, scores, descriptions, link } =
    achievement;
  return (
    <li className="border-line border-b last:border-b-0">
      <details className="group">
        <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_1.5rem] items-center gap-x-6 gap-y-3 py-5 lg:grid-cols-[9rem_minmax(0,1fr)_auto_1.5rem] [&::-webkit-details-marker]:hidden">
          <span className="pixel text-mute col-span-2 col-start-1 row-start-1 lg:col-span-1">
            {date.toUpperCase()}
          </span>

          <span className="col-start-1 row-start-2 flex min-w-0 flex-col gap-y-1 lg:col-start-2 lg:row-start-1">
            <Heading className="text-title group-hover:text-accent-hover leading-tight font-bold">
              {name}
            </Heading>
            <span className="font-pixel text-caption text-mute text-balance">
              {(ranking ?? category).toUpperCase()}
            </span>
          </span>

          {scores ? <Scores name={name} scores={scores} /> : null}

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
              items={descriptions}
              className="text-mute gap-y-3 leading-relaxed"
            />
            {link ? <AchievementLink link={link} /> : null}
          </div>
        </div>
      </details>
    </li>
  );
}

export function Achievements({ types = [], headingLevel = "h2" }) {
  return (
    <FilteredList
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
