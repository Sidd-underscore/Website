import { ScrambledText } from "@/components/status/scrambled-text";
import { StatusScreen } from "@/components/status/status-screen";

export default function Unauthorized() {
  return (
    <StatusScreen number={401} color="cyan" title="How did we get here?">
      <ScrambledText rows={7} />
    </StatusScreen>
  );
}
