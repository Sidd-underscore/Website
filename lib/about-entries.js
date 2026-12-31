import { achievements } from "@/data/achievements";
import { projects } from "@/data/projects";
import { roles } from "@/data/roles";
import { directory, pageNumber, projectPath, workPath } from "@/lib/pages";

function findById(entries, id) {
  const entry = entries.find((candidate) => candidate.id === id);
  if (!entry) throw new Error(`Nothing has the id "${id}"`);
  return entry;
}

function linkToPage(path) {
  return { href: path, number: pageNumber(path) };
}

function siteLabel(url) {
  const domain = new URL(url).hostname.split(".").slice(-2).join(".");
  return `${domain.toUpperCase()} ↗`;
}

function linkToAchievement({ link }) {
  if (!link) return {};
  if (link.url.startsWith("/")) return linkToPage(link.url);
  return { href: link.url, number: siteLabel(link.url), external: true };
}

export function resolveLink(target) {
  if (!target) return {};
  if (target.page) {
    const page = directory.find(({ number }) => number === target.page);
    return linkToPage(page.path);
  }
  if (target.project) {
    return linkToPage(projectPath(findById(projects, target.project)));
  }
  if (target.work) return linkToPage(workPath(findById(roles, target.work)));
  return linkToAchievement(findById(achievements, target.achievement));
}

function iconFor(types, fallback) {
  if (types.includes("video") || types.includes("livestreaming")) {
    return "camera";
  }
  return types.includes("lighting") ? "light" : fallback;
}

function summarizeProject(project) {
  const technologies = project.technologies.slice(0, 2);
  const tags =
    technologies.length > 0
      ? [project.types[0], technologies.join(" + ")]
      : project.types.slice(0, 2);
  return {
    key: `project-${project.id}`,
    icon: iconFor(project.types, "page"),
    image: project.featuredImage?.src,
    title: project.name,
    meta: tags.join(" / "),
    text: project.description,
  };
}

function firstDetail([first]) {
  if (typeof first === "string") return first;
  const firstLine = first.items.find((item) => typeof item === "string");
  return `${first.title}: ${firstLine}`;
}

function summarizeRole(role) {
  const [employer] = role.location.split(",");
  return {
    key: `work-${role.id}`,
    icon: iconFor(role.types, "briefcase"),
    title: role.name,
    meta: `${employer} / ${role.dates}`,
    text: firstDetail(role.details),
  };
}

function summarizeAchievement(achievement) {
  const results = achievement.scores
    ? achievement.scores.map(({ name, score }) => `${name} ${score}`)
    : [achievement.ranking, achievement.date].filter(Boolean);
  return {
    key: `award-${achievement.id}`,
    icon: "trophy",
    title: achievement.name,
    meta: results.join(" / "),
    text: achievement.descriptions[0],
  };
}

function summarize(entry) {
  if (entry.project) return summarizeProject(findById(projects, entry.project));
  if (entry.work) return summarizeRole(findById(roles, entry.work));
  return summarizeAchievement(findById(achievements, entry.achievement));
}

export function summarizeEntry(entry) {
  return { ...resolveLink(entry), ...summarize(entry) };
}
