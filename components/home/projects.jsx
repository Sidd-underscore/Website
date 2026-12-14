import { projects } from "@/data/projects";
import { projectNumber } from "@/lib/pages";
import { formatArrayIntoSentence } from "@/lib/utils";
import { ProjectDirectory } from "@/components/home/project-directory";

const PHOTO_TYPES = ["technical theatre", "video", "lighting"];

/** Software projects show a screenshot; stage work shows a photograph. */
export function isScreenshot(project) {
  return !project.type.some((type) => PHOTO_TYPES.includes(type));
}

/*
  P500 PROJECTS. The server reads the data and hands the list only what it
  shows, so the long write-ups never ship to the browser for a listing.
*/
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
  const prefix = formatArrayIntoSentence(
    types,
    ", ",
    types.length === 2 ? " and " : ", and ",
    true,
  );

  return (
    <ProjectDirectory
      items={items}
      title={title ?? `${prefix ? prefix + " " : ""}Projects`}
      intro={intro}
      defaultTypes={defaultProjectTypes ?? []}
      defaultTech={(defaultTechnologies ?? []).map((technology) => technology.name)}
      headingLevel={headingLevel}
      className={className}
    />
  );
}
