import { Scrambled, StatusScreen } from "@/components/site/status";

export default function Forbidden() {
  return (
    <>
      <title>Access restricted / Sidd</title>
      <StatusScreen number={403} color="magenta" title="Access restricted">
        <Scrambled />
        <p className="max-w-[52ch] text-body-lg leading-snug">
          Nothing to see here. Try the directory.
        </p>
      </StatusScreen>
    </>
  );
}
