import { achievements } from "@/data/achievements";
import { ResultsBoard } from "@/components/home/results-board";

function latestYear(achievement) {
  const dates = [
    achievement.date,
    ...(achievement.split?.children ?? []).map((child) => child.date),
  ];
  const years = dates.join(" ").match(/\d{4}/g) ?? [];
  return Math.max(0, ...years.map(Number));
}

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
