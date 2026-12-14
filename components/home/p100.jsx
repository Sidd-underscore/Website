import { Achievements } from "@/components/home/achievements";
import { Projects } from "@/components/home/projects";
import { Welcome } from "@/components/home/welcome";
import { Work } from "@/components/home/work";
import { Frame } from "@/components/site/text";
import { SayHi } from "@/components/site/say-hi";

export function IndexPage() {
  return (
    <Frame className="flex flex-col gap-y-20 pt-8 lg:pt-10">
      <div className="pb-8 lg:pb-12">
        <Welcome />
      </div>
      <Projects />
      <Work />
      <Achievements />
      <SayHi />
    </Frame>
  );
}
