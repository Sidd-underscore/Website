import { achievements } from "@/data/achievements";
import { ResultsBoard } from "@/components/home/results-board";

/**
 * The most recent year an entry mentions, in its date or its scores, so
 * "2024 - Present" with a 2025 score sorts as 2025. Free-text dates
 * ("March 9th, 2024") only need their years read.
 */
function latestYear(achievement) {
  const dates = [
    achievement.date,
    ...(achievement.split?.children ?? []).map((child) => child.date),
  ];
  const years = dates.join(" ").match(/\d{4}/g) ?? [];
  return Math.max(0, ...years.map(Number));
}

/*
  P700 ACHIEVEMENTS, newest first. Same-year entries keep their data order.
*/
export function Achievements({
  className,
  defaultAchievementTypes,
  title = "Achievements",
  intro,
  headingLevel = "h2",
}) {
  const items = [...achievements]
    .sort((a, b) => latestYear(b) - latestYear(a))
    .map((achievement) => ({
      id: achievement.id,
      name: achievement.name,
      date: achievement.date,
      category: achievement.category,
      ranking: achievement.ranking,
      descriptions: achievement.descriptions,
      types: achievement.type,
      link: achievement.link ?? null,
      scores:
        achievement.split?.type === "score"
          ? achievement.split.children.map((child) => ({
              name: child.name,
              date: child.date,
              score: child.score,
            }))
          : [],
    }));

  return (
    <ResultsBoard
      items={items}
      title={title}
      intro={intro}
      defaultTypes={defaultAchievementTypes ?? []}
      headingLevel={headingLevel}
      className={className}
    />
  );
}
