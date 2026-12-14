import { Searching } from "@/components/site/searching";
import { StatusDirectory, StatusScreen } from "@/components/site/status";
import { numberedProjects } from "@/lib/pages";

const projectPages = numberedProjects.map(({ project, number }) => ({
  number,
  path: "/projects/" + project.id,
  title: project.name,
  color: "green",
}));

export default function ProjectNotFound() {
  return (
    <StatusScreen
      number={404}
      color="yellow"
      title="Project not found"
      aside={<StatusDirectory title="All projects" pages={projectPages} />}
    >
      <Searching />
    </StatusScreen>
  );
}
