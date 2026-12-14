import { Achievements } from "@/components/home/achievements";
import { Frame } from "@/components/site/text";

export const metadata = {
  title: "Achievements",
  description:
    "Sidd's achievements: coding and cybersecurity competition placements, the Congressional App Challenge, DELF and DALF French certifications, and AP and IB scores.",
};

export default function AchievementsPage() {
  return (
    <Frame className="pt-8">
      <Achievements headingLevel="h1" />
    </Frame>
  );
}
