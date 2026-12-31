import { FIXED_PAGES, INFORMATION_PAGES, STATUS_PAGES } from "@/data/pages";
import { projects } from "@/data/projects";
import { roles } from "@/data/roles";

const FIRST_PROJECT_NUMBER = 501;
const FIRST_ROLE_NUMBER = 601;

export function projectPath(project) {
  return project.projectPath ?? `/projects/${project.id}`;
}

export function workPath(role) {
  return `/work/${role.id}`;
}

export const projectPages = projects
  .filter((project) => !project.projectPath)
  .map((project, index) => ({
    number: FIRST_PROJECT_NUMBER + index,
    path: projectPath(project),
    title: project.name,
    color: "green",
  }));

export const workPages = roles.map((role, index) => ({
  number: FIRST_ROLE_NUMBER + index,
  path: workPath(role),
  title: role.name,
  color: "paper",
}));

export const directory = [
  ...FIXED_PAGES,
  ...INFORMATION_PAGES,
  ...projectPages,
  ...workPages,
  ...STATUS_PAGES,
].sort((first, second) => first.number - second.number);

export function pageNumber(path) {
  return directory.find((page) => page.path === path).number;
}
