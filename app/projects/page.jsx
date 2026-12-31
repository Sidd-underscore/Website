import { Projects } from "@/components/listings/projects";
import { PageFrame } from "@/components/site/page-frame";
import { YEARS_OF_CODING } from "@/data/site";

export const metadata = {
  title: "Projects",
  description: `Apps, sites, projections and lightshows from ${YEARS_OF_CODING} years of coding and design. Filter by type or by what they're built with.`,
};

export default function ProjectsPage() {
  return (
    <PageFrame className="pt-8">
      <Projects headingLevel="h1" />
    </PageFrame>
  );
}
