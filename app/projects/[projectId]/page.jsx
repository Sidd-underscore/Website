import { notFound } from "next/navigation";
import { isScreenshot, Projects } from "@/components/home/projects";
import { ProjectPicture } from "@/components/home/project-directory";
import { Frame, PageTitle, buttonClass } from "@/components/site/text";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { projects } from "@/data/projects";
import { projectNumber } from "@/lib/pages";

export function generateStaticParams() {
  return projects
    .filter((project) => !project.projectPath)
    .map((project) => ({ projectId: project.id }));
}

export async function generateMetadata(props) {
  const { projectId } = await props.params;
  const project = projects.find((e) => e.id === projectId);

  if (!project) {
    return {
      title: "Project not found",
      description: "There's no project at this address.",
    };
  }

  return {
    title: project.name + " / Projects",
    description: project.description.trim(),
  };
}

export default async function ProjectPage(props) {
  const { projectId } = await props.params;
  const project = projects.find((e) => e.id === projectId);

  if (!project) notFound();

  const number = projectNumber(project);
  const technologies = (project.technologies ?? []).map(
    (technology) => technology.name,
  );

  return (
    <Frame className="flex flex-col gap-y-12 pt-8">
      <PageTitle number={number} title={project.name} color="green" />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <div className="flex min-w-0 flex-col gap-y-6">
          <p className="text-title leading-snug font-medium">
            {project.description.trim()}
          </p>
          <dl className="border-line grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-y py-4">
            <dt className="text-mute text-sm font-bold">Type</dt>
            <dd className="pixel text-paper uppercase">
              {project.type.join(", ")}
            </dd>
            {technologies.length > 0 ? (
              <>
                <dt className="text-mute text-sm font-bold">Built with</dt>
                <dd className="pixel text-green uppercase">
                  {technologies.join(", ")}
                </dd>
              </>
            ) : null}
          </dl>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className={buttonClass("solid", "green")}
            >
              Go to the project
              <PixelIcon name="external" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>

        {project.featuredImage ? (
          <ProjectPicture
            image={project.featuredImage}
            imageName={project.featuredImageName}
            screen={isScreenshot(project)}
            name={project.name}
            ratio="4 / 3"
            sizes="(min-width: 64rem) 45vw, 100vw"
            eager
          />
        ) : null}
      </div>

      <article className="write-up">{project.longDescription}</article>

      <Projects title="Other projects" exclude={project.id} className="pt-8" />
    </Frame>
  );
}
