import { NotFoundScreen } from "@/components/status/status-screen";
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
