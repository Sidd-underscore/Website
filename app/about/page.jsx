import { Explorer } from "@/components/about/explorer";
import { Timeline } from "@/components/about/timeline";
import { SayHi } from "@/components/site/say-hi";
import { Section } from "@/components/site/section";
import { Frame, PageTitle } from "@/components/site/text";
import { ABOUT_COLUMNS, TIMELINE } from "@/data/about";
import { resolveLink, summarizeEntry } from "@/lib/pages";

export const metadata = {
  title: "About me",
  description:
    "Sidd is a developer, filmmaker and theatrical lighting technician. Learn more about various projects, work experience, and awards.",
};

const folders = ABOUT_COLUMNS.map(({ id, name, color, page, files }) => ({
  id,
  name,
  color,
  ...resolveLink({ page }),
  items: files.map(summarizeEntry),
}));

const timeline = TIMELINE.map(({ to, ...entry }) => {
  const { href, number } = resolveLink(to);
  return { ...entry, href, page: number };
});

export default function AboutPage() {
  return (
    <Frame face="about" className="flex flex-col gap-y-20 pt-8">
      <PageTitle number={101} title="About" face="about" />

      <section aria-labelledby="explorer-heading">
        <h2 id="explorer-heading" className="sr-only">
          Projects, roles and awards
        </h2>
        <Explorer folders={folders} />
      </section>

      <Section
        face="about"
        id="timeline-heading"
        title="Timeline"
        meta="2019 - NOW"
      >
        <Timeline entries={timeline} />
      </Section>

      <SayHi />
    </Frame>
  );
}
