import { projects } from "@/data/projects";
import { pageNumber, projectPath } from "@/lib/pages";
import { ProjectDirectory } from "@/components/home/project-directory";

const PHOTO_TYPES = ["technical theatre", "video", "lighting"];

export function isScreenshot(project) {
  return !project.type.some((type) => PHOTO_TYPES.includes(type));
}

export function Projects({
  face,
  className,
  types = [],
  technologies = [],
  title = "Projects",
  exclude,
  headingLevel = "h2",
}) {
  const items = projects
    .filter((project) => project.id !== exclude)
    .map((project) => ({
      id: project.id,
      number: pageNumber(projectPath(project)),
      name: project.name,
      description: project.description,
      types: project.type,
      technologies: project.technologies,
      href: projectPath(project),
      screen: isScreenshot(project),
      imageName: project.featuredImageName,
      imageAlt: project.featuredImageAlt,
      image: project.featuredImage?.src,
    }));

  return (
    <ProjectDirectory
      face={face}
      items={items}
      title={title}
      types={types}
      technologies={technologies}
      headingLevel={headingLevel}
      className={className}
    />
  );
}
