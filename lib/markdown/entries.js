import { bulletList, cleanLine, linkTo } from "@/lib/markdown/format";
import { projectPath, workPath } from "@/lib/pages";

function projectLine(project) {
  const { name, description, technologies } = project;
  const link = linkTo(name, projectPath(project));
  const builtWith =
    technologies.length > 0 ? ` _(${technologies.join(", ")})_` : "";
  return `**${link}**: ${cleanLine(description)}${builtWith}`;
}

export function projectList(projects) {
  return bulletList(projects.map(projectLine));
}

function roleLine(role) {
  const link = linkTo(role.name, workPath(role));
  return `**${link}**, ${role.location} (${role.dates})`;
}

export function roleList(roles) {
  return bulletList(roles.map(roleLine));
}

function roleDetailLine(detail) {
  if (!detail.items) return `- ${cleanLine(detail)}`;
  const items = bulletList(detail.items.map(cleanLine), "  ");
  return `- **${detail.title}**\n${items}`;
}

export function roleDetails({ details }) {
  return details.map(roleDetailLine).join("\n");
}

export function achievementTitle({ name, link }) {
  return link ? linkTo(name, link.url) : name;
}

function endWithPeriod(sentence) {
  return /[.!?]$/.test(sentence) ? sentence : `${sentence}.`;
}

function scoreSentence(scores) {
  const results = scores.map(
    ({ name, score, date }) => `${name} ${score} (${date})`,
  );
  return `Scores: ${results.join(", ")}.`;
}

function achievementLine(achievement) {
  const { date, ranking, descriptions, scores } = achievement;
  return [
    `**${achievementTitle(achievement)}** (${date}):`,
    ranking ? `${ranking}.` : null,
    endWithPeriod(cleanLine(descriptions[0])),
    scores ? scoreSentence(scores) : null,
  ]
    .filter(Boolean)
    .join(" ");
}

export function achievementList(achievements) {
  return bulletList(achievements.map(achievementLine));
}

export function lightshowList(videos) {
  return bulletList(
    videos.map(
      ({ title, id }) => `**${title}**: https://www.youtube.com/watch?v=${id}`,
    ),
  );
}
