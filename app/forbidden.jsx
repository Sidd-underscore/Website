import { Scrambled, StatusScreen } from "@/components/site/status";

export default function Forbidden() {
  return (
    <StatusScreen number={403} color="magenta" title="Access restricted">
      <Scrambled />
      <p className="text-body-lg max-w-lg leading-snug">
        Nothing to see here. Try the directory.
      </p>
    </StatusScreen>
  );
}
