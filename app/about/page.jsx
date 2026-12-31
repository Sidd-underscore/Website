import { Explorer } from "@/components/about/explorer";
import { Listings } from "@/components/about/listings";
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

const timeline = TIMELINE.map(({ when, type, title, to }) => {
  const { href, number } = resolveLink(to);
  return { when, type, title, href, page: number };
});

export default function AboutPage() {
  return (
    <Frame face="about" className="flex flex-col gap-y-20 pt-8">
      <section aria-labelledby="101">
        <PageTitle id="101" number={101} title="About" face="about" />
      </section>

      <section className="flex flex-col">
        <Explorer folders={folders} />
      </section>

      <Section id="timeline-heading" title="Timeline" meta="2019 - NOW">
        <Listings items={timeline} />
      </Section>

      <SayHi />
    </Frame>
  );
}
