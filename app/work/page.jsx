import { Work } from "@/components/listings/work";
import { PageFrame } from "@/components/site/page-frame";

export const metadata = {
  title: "Work",
  description:
    "Where Sidd has worked: software development at PayLynxs, research at Rebound, A/V and livestreaming, and technical theatre around Portland.",
};

export default function WorkPage() {
  return (
    <PageFrame className="pt-8">
      <Work headingLevel="h1" />
    </PageFrame>
  );
}
