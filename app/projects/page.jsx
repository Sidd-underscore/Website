import { Projects } from "@/components/home/projects";
import { Frame } from "@/components/site/text";

const year = new Date().getFullYear();

export const metadata = {
  title: "Projects",
  description: `Apps, sites, projections and lightshows from ${year - 2019} years of coding and design. Filter by type or by what they're built with.`,
};

export default function ProjectsPage() {
  return (
    <Frame className="pt-8">
      <Projects headingLevel="h1" />
    </Frame>
  );
}
