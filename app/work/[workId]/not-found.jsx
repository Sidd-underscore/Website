import { NotFoundScreen } from "@/components/site/status";
import { workPages } from "@/lib/pages";

export default function RoleNotFound() {
  return (
    <NotFoundScreen
      title="Role not found"
      directoryTitle="All roles"
      directoryPages={workPages}
    />
  );
}
