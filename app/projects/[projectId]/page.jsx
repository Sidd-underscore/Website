import { notFound } from "next/navigation";
import {
  describePicture,
  ProjectPicture,
} from "@/components/listings/project-picture";
import { Projects } from "@/components/listings/projects";
import { PageFrame } from "@/components/site/page-frame";
import { PageTitle } from "@/components/site/page-title";
import { Button } from "@/components/ui/button";
import { Fact, Facts } from "@/components/ui/facts";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { Prose } from "@/components/ui/prose";
import { projects } from "@/data/projects";
import { pageNumber, projectPath } from "@/lib/pages";

export function generateStaticParams() {
  return projects
    .filter((project) => !project.projectPath)
    .map((project) => ({ projectId: project.id }));
}

async function findProject(params) {
  const { projectId } = await params;
  return projects.find((project) => project.id === projectId);
}

export async function generateMetadata({ params }) {
  const project = await findProject(params);

  if (!project) {
    return {
      title: "Project not found",
      description: "There's no project at this address.",
    };
  }

  return {
    title: `${project.name} / Projects`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }) {
  const project = await findProject(params);
  if (!project) notFound();

  const picture = describePicture(project);

  return (
    <PageFrame className="flex flex-col gap-y-12 pt-8">
      <PageTitle
        subpage
        number={pageNumber(projectPath(project))}
        title={project.name}
        color="green"
      />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <div className="flex min-w-0 flex-col gap-y-6">
          <p className="text-lead leading-snug font-medium">
            {project.description}
          </p>
          <Facts>
            <Fact label="Type">{project.types.join(", ")}</Fact>
            {project.technologies.length > 0 ? (
              <Fact label="Built with" className="text-green-11">
                {project.technologies.join(", ")}
              </Fact>
            ) : null}
          </Facts>
          {project.url ? (
            <Button href={project.url} newTab color="green">
              Go to the project
              <PixelIcon name="external" />
            </Button>
          ) : null}
        </div>

        {picture ? (
          <ProjectPicture
            picture={picture}
            sizes="(min-width: 64rem) 45vw, 100vw"
            eager
          />
        ) : null}
      </div>

      <Prose>{project.story}</Prose>

      <Projects title="Other projects" exclude={project.id} className="pt-8" />
    </PageFrame>
  );
}
