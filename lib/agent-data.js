import { achievements } from "@/data/achievements";
import { projects } from "@/data/projects";
import { shorts, shows } from "@/data/shows";
import { work } from "@/data/work";
import { projectPath, workPath } from "@/lib/pages";

export const agentData = {
  projects: projects.map((project) => ({
    ...project,
    path: projectPath(project),
  })),
  work: work.map((role) => ({ ...role, path: workPath(role) })),
  lightshows: [...shows, ...shorts],
  achievements,
};
