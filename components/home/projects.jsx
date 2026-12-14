import { projects } from "@/data/projects";
import { projectNumber } from "@/lib/pages";
import { titleList } from "@/lib/utils";
import { ProjectDirectory } from "@/components/home/project-directory";

const PHOTO_TYPES = ["technical theatre", "video", "lighting"];

export function isScreenshot(project) {
  return !project.type.some((type) => PHOTO_TYPES.includes(type));
}

export function Projects({
  className,
  defaultProjectTypes,
  defaultTechnologies,
  title,
  intro,
  exclude,
  headingLevel = "h2",
}) {
  const items = projects
    .filter((project) => project.id !== exclude)
    .map((project) => ({
      id: project.id,
      number: projectNumber(project),
      name: project.name,
      description: project.description,
      types: project.type,
      tech: (project.technologies ?? []).map((technology) => technology.name),
      href: project.projectPath ?? "/projects/" + project.id,
      screen: isScreenshot(project),
      imageName: project.featuredImageName,
      image: project.featuredImage
        ? {
            src: project.featuredImage.src,
            width: project.featuredImage.width,
            height: project.featuredImage.height,
          }
        : null,
    }));

  const types = defaultProjectTypes ?? [];
  const prefix = titleList(types);

  return (
    <ProjectDirectory
      items={items}
      title={title ?? `${prefix ? prefix + " " : ""}Projects`}
      intro={intro}
      defaultTypes={types}
      defaultTech={(defaultTechnologies ?? []).map((technology) => technology.name)}
      headingLevel={headingLevel}
      className={className}
    />
  );
}
