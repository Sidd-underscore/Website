import { Searching } from "@/components/site/searching";
import { StatusDirectory, StatusScreen } from "@/components/site/status";
import { projectPages } from "@/lib/pages";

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
