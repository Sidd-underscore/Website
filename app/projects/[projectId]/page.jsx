import { notFound } from "next/navigation";
import { isScreenshot, Projects } from "@/components/home/projects";
import { ProjectPicture } from "@/components/home/project-picture";
import { Frame, PageTitle } from "@/components/site/text";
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
    description: project.description,
  };
}

export default async function ProjectPage(props) {
  const { projectId } = await props.params;
  const project = projects.find((e) => e.id === projectId);

  if (!project) notFound();

  return (
    <Frame className="flex flex-col gap-y-12 pt-8">
      <PageTitle
        subpage
        number={pageNumber(projectPath(project))}
        title={project.name}
        color="green"
      />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <div className="flex min-w-0 flex-col gap-y-6">
          <p className="text-lede leading-snug font-medium">
            {project.description}
          </p>
          <Facts>
            <Fact label="Type">{project.type.join(", ")}</Fact>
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

        {project.featuredImage ? (
          <ProjectPicture
            image={project.featuredImage.src}
            imageName={project.featuredImageName}
            imageAlt={project.featuredImageAlt}
            screen={isScreenshot(project)}
            sizes="(min-width: 64rem) 45vw, 100vw"
            eager
          />
        ) : null}
      </div>

      <Prose>{project.longDescription}</Prose>

      <Projects title="Other projects" exclude={project.id} className="pt-8" />
    </Frame>
  );
}
