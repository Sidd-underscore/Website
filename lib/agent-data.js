import { achievements } from "@/data/achievements";
import { shorts, shows } from "@/data/shows";
import { projects } from "@/data/projects";
import { work } from "@/data/work";

export function getAgentData() {
  return {
    projects: projects.map((project) => ({
      id: project.id,
      name: project.name,
      description: project.description,
      url: project.url,
      projectPath: project.projectPath,
      type: project.type,
      technologies: project.technologies.map((technology) => technology.name),
    })),
    work: work.map((workItem) => ({
      id: workItem.id,
      name: workItem.name,
      location: workItem.location,
      dates: workItem.dates,
      type: workItem.type,
      details: workItem.details,
    })),
    lightshows: [...shows, ...shorts].map((show) => ({
      id: show.id,
      title: show.title,
    })),
    achievements: achievements.map((achievement) => ({
      name: achievement.name,
      date: achievement.date,
      category: achievement.category,
      ranking: achievement.ranking,
      descriptions: achievement.descriptions,
      type: achievement.type,
      link: achievement.link?.url,
      scores: achievement.split?.children ?? [],
    })),
  };
}
