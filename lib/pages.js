import { projects } from "@/data/projects";
import { work } from "@/data/work";
import { achievements } from "@/data/achievements";
import { FIXED_PAGES, INFO_PAGES, STATUS_PAGES } from "@/data/pages";

export function projectPath(project) {
  return project.projectPath ?? "/projects/" + project.id;
}

export function workPath(role) {
  return "/work/" + role.id;
}

export const projectPages = projects
  .filter((project) => !project.projectPath)
  .map((project, index) => ({
    number: 501 + index,
    path: projectPath(project),
    title: project.name,
    color: "green",
  }));

export const workPages = work.map((role, index) => ({
  number: 601 + index,
  path: workPath(role),
  title: role.name,
  color: "paper",
}));

export const directory = [
  ...FIXED_PAGES,
  ...INFO_PAGES,
  ...projectPages,
  ...workPages,
  ...STATUS_PAGES.map((page) => ({ ...page, hidden: true })),
].sort((a, b) => a.number - b.number);

export function pageNumber(path) {
  return directory.find((page) => page.path === path).number;
}

function pageLink(path) {
  return { href: path, number: pageNumber(path) };
}

function siteLabel(url) {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return host.split(".").slice(-2).join(".").toUpperCase() + " \u2197";
}

function findById(entries, id) {
  const entry = entries.find((candidate) => candidate.id === id);
  if (!entry) throw new Error(`Nothing has the id "${id}"`);
  return entry;
}

function achievementLink({ link }) {
  if (!link) return {};
  if (link.url.startsWith("/")) return pageLink(link.url);
  return { href: link.url, number: siteLabel(link.url), external: true };
}

export function resolveLink(target) {
  if (!target) return {};
  if (target.page) {
    return pageLink(directory.find((page) => page.number === target.page).path);
  }
  if (target.project) {
    return pageLink(projectPath(findById(projects, target.project)));
  }
  if (target.work) return pageLink(workPath(findById(work, target.work)));
  return achievementLink(findById(achievements, target.achievement));
}

function fileKind(types, fallback) {
  if (types.includes("video") || types.includes("livestreaming")) {
    return "camera";
  }
  return types.includes("lighting") ? "light" : fallback;
}

function summarizeProject(project) {
  const tools = project.technologies.slice(0, 2);
  const meta = tools.length
    ? [project.type[0], tools.join(" + ")]
    : project.type.slice(0, 2);
  return {
    key: "project-" + project.id,
    kind: fileKind(project.type, "page"),
    image: project.featuredImage?.src,
    title: project.name,
    meta: meta.join(" / ").toUpperCase(),
    text: project.description,
  };
}

function firstDetail([first]) {
  if (typeof first === "string") return first;
  const line = first.items.find((item) => typeof item === "string");
  return `${first.title}: ${line}`;
}

function summarizeRole(role) {
  return {
    key: "work-" + role.id,
    kind: fileKind(role.type, "briefcase"),
    title: role.name,
    meta: `${role.location.split(",")[0]} / ${role.dates}`.toUpperCase(),
    text: firstDetail(role.details),
  };
}

function summarizeAchievement(achievement) {
  const meta = achievement.scores
    ? achievement.scores.map(({ name, score }) => `${name} ${score}`)
    : [achievement.ranking, achievement.date].filter(Boolean);
  return {
    key: "award-" + achievement.id,
    kind: "trophy",
    title: achievement.name,
    meta: meta.join(" / ").toUpperCase(),
    text: achievement.descriptions[0],
  };
}

function summarize(entry) {
  if (entry.project) return summarizeProject(findById(projects, entry.project));
  if (entry.work) return summarizeRole(findById(work, entry.work));
  return summarizeAchievement(findById(achievements, entry.achievement));
}

export function summarizeEntry(entry) {
  return { ...resolveLink(entry), ...summarize(entry) };
}
