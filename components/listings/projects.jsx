import { ProjectList } from "@/components/listings/project-list";
import { describePicture } from "@/components/listings/project-picture";
import { projects } from "@/data/projects";
import { pageNumber, projectPath } from "@/lib/pages";

function describeProject(project) {
  const path = projectPath(project);
  return {
    id: project.id,
    number: pageNumber(path),
    href: path,
    name: project.name,
    description: project.description,
    types: project.types,
    technologies: project.technologies,
    picture: describePicture(project),
  };
}

export function Projects({
  title = "Projects",
  types = [],
  technologies = [],
  headingLevel = "h2",
  exclude,
  ...listing
}) {
  const listed = projects.filter((project) => project.id !== exclude);
  return (
    <ProjectList
      {...listing}
      title={title}
      types={types}
      technologies={technologies}
      headingLevel={headingLevel}
      projects={listed.map(describeProject)}
    />
  );
}
