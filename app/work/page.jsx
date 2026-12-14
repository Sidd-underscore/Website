import { Work } from "@/components/home/work";
import { Frame } from "@/components/site/text";

export const metadata = {
  title: "Work",
  description:
    "Where Sidd has worked: software development at PayLynxs, research at Rebound, A/V and livestreaming, and technical theatre around Portland.",
};

export default function WorkPage() {
  return (
    <Frame className="pt-8">
      <Work
        headingLevel="h1"
      />
    </Frame>
  );
}
