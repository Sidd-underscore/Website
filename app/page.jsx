import { Achievements } from "@/components/home/achievements";
import { Projects } from "@/components/home/projects";
import { Welcome } from "@/components/home/welcome";
import { Work } from "@/components/home/work";
import { SayHi } from "@/components/site/say-hi";
import { Frame } from "@/components/site/text";
import { SITE } from "@/data/site.mjs";

export const metadata = {
  title: { absolute: SITE.homeTitle },
};

export default function HomePage() {
  return (
    <Frame className="flex flex-col gap-y-20 pt-8 lg:pt-10">
      <Welcome />
      <Projects />
      <Work />
      <Achievements />
      <SayHi />
    </Frame>
  );
}
