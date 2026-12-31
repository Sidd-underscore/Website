import { NotFoundScreen } from "@/components/site/status";
import { projectPages } from "@/lib/pages";

export default function ProjectNotFound() {
  return (
    <NotFoundScreen
      title="Project not found"
      directoryTitle="All projects"
      directoryPages={projectPages}
    />
  );
}
