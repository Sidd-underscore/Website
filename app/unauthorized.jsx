import { Scrambled, StatusScreen } from "@/components/site/status";

export default function Unauthorized() {
  return (
    <>
      <title>How did we get here? / Sidd</title>
      <StatusScreen number={401} color="cyan" title="How did we get here?">
        <Scrambled rows={7} />

      </StatusScreen>
    </>
  );
}
