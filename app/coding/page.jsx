import { Achievements } from "@/components/listings/achievements";
import { Projects } from "@/components/listings/projects";
import { Work } from "@/components/listings/work";
import { PageFrame } from "@/components/site/page-frame";
import { PageIntro, PageTitle } from "@/components/site/page-title";
import { YEARS_OF_CODING } from "@/data/site";
import { TECHNOLOGIES } from "@/data/technologies";

export const metadata = {
  title: "Coding",
  description: `${YEARS_OF_CODING} years of code, from Discord bots in 2019 to Next.js apps today. Now a software development intern at PayLynxs.`,
};

export default function CodingPage() {
  return (
    <PageFrame theme="code" className="flex flex-col gap-y-20 pt-8">
      <PageTitle number={200} title="Code" theme="code">
        <PageIntro>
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
        </PageIntro>
      </PageTitle>
      <Work
        theme="code"
        title="Coding and Engineering Work"
        types={["coding", "engineering"]}
      />
      <Projects
        theme="code"
        title="Coding Projects"
        types={["coding"]}
        technologies={[
          TECHNOLOGIES.nextJs,
          TECHNOLOGIES.tailwindCss,
          TECHNOLOGIES.react,
          TECHNOLOGIES.javaScript,
          TECHNOLOGIES.html,
        ]}
      />
      <Achievements theme="code" types={["coding"]} />
    </PageFrame>
  );
}
