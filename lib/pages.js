import { projects } from "@/data/projects";
import { work } from "@/data/work";
import { achievements } from "@/data/achievements";

import { FIXED_PAGES, INFO_PAGES, STATUS_PAGES } from "@/data/pages";

const numberedProjects = projects
  .filter((project) => !project.projectPath)
  .map((project, index) => ({ project, number: 501 + index }));

const numberedWork = work.map((workItem, index) => ({
  workItem,
  number: 601 + index,
}));

export function projectNumber(project) {
  if (project.projectPath === "/lightshows") return 300;
  return numberedProjects.find((entry) => entry.project.id === project.id)
    ?.number;
}

export const projectPages = numberedProjects.map(({ project, number }) => ({
  number,
  path: "/projects/" + project.id,
  title: project.name,
  color: "green",
}));

export const workPages = numberedWork.map(({ workItem, number }) => ({
  number,
  path: "/work/" + workItem.id,
  title: workItem.name,
  color: "paper",
}));

export function workNumber(workItem) {
  return numberedWork.find((entry) => entry.workItem.id === workItem.id)
    ?.number;
}

export function resolveLink(to) {
  if (!to) return {};
  if (to.project) {
    const project = projects.find((entry) => entry.id === to.project);
    if (!project) throw new Error(`No project with the id "${to.project}"`);
    return {
      href: project.projectPath ?? "/projects/" + project.id,
      number: projectNumber(project),
    };
  }
  if (to.work) {
    const workItem = work.find((entry) => entry.id === to.work);
    if (!workItem) throw new Error(`No role with the id "${to.work}"`);
    return { href: "/work/" + workItem.id, number: workNumber(workItem) };
  }
  if (to.page) {
    const page = FIXED_PAGES.find((entry) => entry.number === to.page);
    if (!page) throw new Error(`No page numbered ${to.page}`);
    return { href: page.path, number: page.number };
  }
  if (to.achievement) {
    const award = findAchievement(to.achievement);
    if (!award.link) return {};
    const internal = award.link.url.match(/^\/projects\/([\w-]+)$/);
    if (internal) return resolveLink({ project: internal[1] });
    return resolveLink({
      url: award.link.url,
      label: siteLabel(award.link.url),
    });
  }
  return { href: to.url, number: to.label ?? "OPEN", external: true };
}

function findAchievement(id) {
  const award = achievements.find((entry) => entry.id === id);
  if (!award) throw new Error(`No award with the id "${id}"`);
  return award;
}

function siteLabel(url) {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return host.split(".").slice(-2).join(".").toUpperCase() + " \u2197";
}

function firstDetail(details = []) {
  const first = details[0];
  if (!first) return "";
  if (typeof first === "string") return first;
  const line = first.items?.find((item) => typeof item === "string");
  return line ? `${first.title}: ${line}` : first.title;
}

export function summarizeEntry(ref) {
  const link = resolveLink(ref);
  if (ref.project) {
    const project = projects.find((entry) => entry.id === ref.project);
    const tools = (project.technologies ?? [])
      .slice(0, 2)
      .map((tool) => tool.name);
    const what = tools.length
      ? [project.type[0], tools.join(" + ")]
      : project.type.slice(0, 2);
    const types = project.type ?? [];
    const image = project.featuredImage;
    return {
      ...link,
      key: "project-" + project.id,
      kind:
        types.includes("video") || types.includes("film")
          ? "camera"
          : types.includes("lighting")
            ? "light"
            : "page",
      image: typeof image === "string" ? image : (image?.src ?? null),
      title: project.shortName ?? project.name,
      meta: what.join(" / ").toUpperCase(),
      text: project.description.trim(),
    };
  }
  if (ref.work) {
    const workItem = work.find((entry) => entry.id === ref.work);
    const where = workItem.location.split(",")[0];
    const types = workItem.type ?? [];
    return {
      ...link,
      key: "work-" + workItem.id,
      kind: types.includes("livestreaming")
        ? "camera"
        : types.includes("lighting")
          ? "light"
          : "briefcase",
      image: null,
      title: workItem.name,
      meta: `${where} / ${workItem.dates}`.toUpperCase(),
      text: firstDetail(workItem.details),
    };
  }
  if (ref.achievement) {
    const award = findAchievement(ref.achievement);
    const scores =
      award.split?.type === "score"
        ? award.split.children.map((child) => `${child.name} ${child.score}`)
        : null;
    return {
      ...link,
      key: "award-" + award.id,
      kind: "trophy",
      image: null,
      title: award.name,
      meta: (scores ?? [award.ranking, award.date])
        .filter(Boolean)
        .join(" / ")
        .toUpperCase(),
      text: award.descriptions?.[0] ?? "",
    };
  }
  throw new Error("A story names a project, a role or an award");
}

// it's as if
const directory = [
  ...FIXED_PAGES,
  ...INFO_PAGES,
  ...projectPages,
  ...workPages,
  ...STATUS_PAGES.map((page) => ({ ...page, hidden: true })),
].sort((a, b) => a.number - b.number);

export function buildDirectory() {
  return directory;
}

export function findPage(number) {
  return directory.find((page) => page.number === Number(number));
}
