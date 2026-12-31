import { Welcome } from "@/components/home/welcome";
import { Achievements } from "@/components/listings/achievements";
import { Projects } from "@/components/listings/projects";
import { Work } from "@/components/listings/work";
import { PageFrame } from "@/components/site/page-frame";
import { SayHello } from "@/components/site/say-hello";
import { SITE } from "@/data/site";

export const metadata = {
  title: { absolute: SITE.homeTitle },
};

export default function HomePage() {
  return (
    <PageFrame className="flex flex-col gap-y-20 pt-8">
      <Welcome />
      <Projects />
      <Work />
      <Achievements />
      <SayHello />
    </PageFrame>
  );
}
