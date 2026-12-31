import { Achievements } from "@/components/listings/achievements";
import { PageFrame } from "@/components/site/page-frame";

export const metadata = {
  title: "Achievements",
  description:
    "Sidd's achievements: coding and cybersecurity competition placements, the Congressional App Challenge, DELF and DALF French certifications, and AP and IB scores.",
};

export default function AchievementsPage() {
  return (
    <PageFrame className="pt-8">
      <Achievements headingLevel="h1" />
    </PageFrame>
  );
}
