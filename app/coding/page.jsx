import { Work } from "@/components/home/work";
import { Achievements } from "@/components/home/achievements";
import { Projects } from "@/components/home/projects";
import { Frame, Intro, PageTitle } from "@/components/site/text";
import { technologyInformation } from "@/data/technologies";

const year = new Date().getFullYear();

export const metadata = {
  title: "Coding",
  description: `${year - 2019} years of code, from Discord bots in 2019 to Next.js apps today. Now a software development intern at PayLynxs.`,
};

export default function CodingPage() {
  return (
    <Frame face="code" className="flex flex-col gap-y-20 pt-8">
      <PageTitle number={200} title="Code" face="code">
        <Intro>
          I started coding in 2019, initially learning JavaScript to create
          Discord bots before expanding into web development and UI/UX design.
          Since then, I&apos;ve worked with technologies like React, Next.js,
          Tailwind CSS, and Figma to build websites and applications. I&apos;ve
          gained experience through freelance projects, serving as a Replit
          Community Ambassador, participating in Replit Bounties, and competing
          in events like the Congressional App Challenge, where I received an
          honorable mention in 2025. I also interned in a medical clinic as a
          research assistant in 2025 to develop software tools for analysis of
          patient data for research purposes. Today, I&apos;m a software
          development intern at PayLynxs, and I build projects for freelance
          clients, school, and myself.
        </Intro>
      </PageTitle>
      <Work
        face="code"
        title="Coding and Engineering Work"
        types={["coding", "engineering"]}
      />
      <Projects
        face="code"
        title="Coding Projects"
        types={["coding"]}
        technologies={[
          technologyInformation.nextjs,
          technologyInformation.tailwindcss,
          technologyInformation.react,
          technologyInformation.js,
          technologyInformation.html,
        ]}
      />
      <Achievements face="code" types={["coding"]} />
    </Frame>
  );
}
