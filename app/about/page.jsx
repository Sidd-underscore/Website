import { Explorer } from "@/components/about/explorer";
import { Timeline } from "@/components/about/timeline";
import { PageFrame } from "@/components/site/page-frame";
import { PageTitle } from "@/components/site/page-title";
import { SayHello } from "@/components/site/say-hello";
import { Section } from "@/components/site/section";
import { EXPLORER_FOLDERS, TIMELINE } from "@/data/about";
import { resolveLink, summarizeEntry } from "@/lib/about-entries";

export const metadata = {
  title: "About me",
  description:
    "Sidd is a developer, filmmaker and theatrical lighting technician. Learn more about various projects, work experience, and awards.",
};

const folders = EXPLORER_FOLDERS.map(({ page, files, ...folder }) => ({
  ...folder,
  ...resolveLink({ page }),
  files: files.map(summarizeEntry),
}));

const timeline = TIMELINE.map(({ link, ...entry }) => {
  const { href, number } = resolveLink(link);
  return { ...entry, href, page: number };
});

export default function AboutPage() {
  return (
    <PageFrame theme="about" className="flex flex-col gap-y-20 pt-8">
      <PageTitle number={101} title="About" theme="about" />

      <section aria-labelledby="explorer-heading">
        <h2 id="explorer-heading" className="sr-only">
          Projects, roles and awards
        </h2>
        <Explorer folders={folders} />
      </section>

      <Section
        theme="about"
        id="timeline-heading"
        title="Timeline"
        meta="2019 - NOW"
      >
        <Timeline entries={timeline} />
      </Section>

      <SayHello />
    </PageFrame>
  );
}
