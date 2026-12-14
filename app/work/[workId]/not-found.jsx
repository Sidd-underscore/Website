import { Searching } from "@/components/site/searching";
import { StatusDirectory, StatusScreen } from "@/components/site/status";
import { numberedWork } from "@/lib/pages";

const workPages = numberedWork.map(({ workItem, number }) => ({
  number,
  path: "/work/" + workItem.id,
  title: workItem.name,
  color: "paper",
}));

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
