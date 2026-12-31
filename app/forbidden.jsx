import { ScrambledText } from "@/components/status/scrambled-text";
import { StatusScreen } from "@/components/status/status-screen";

export default function Forbidden() {
  return (
    <StatusScreen number={403} color="pink" title="Access restricted">
      <ScrambledText />
      <p className="text-body-large max-w-lg leading-snug">
        Nothing to see here. Try the directory.
      </p>
    </StatusScreen>
  );
}
