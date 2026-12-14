import { Searching } from "@/components/site/searching";
import { StatusDirectory, StatusScreen } from "@/components/site/status";
import { workPages } from "@/lib/pages";

export default function WorkNotFound() {
  return (
    <StatusScreen
      number={404}
      color="yellow"
      title="Role not found"
      aside={<StatusDirectory title="All roles" pages={workPages} />}
    >
      <Searching />
    </StatusScreen>
  );
}
