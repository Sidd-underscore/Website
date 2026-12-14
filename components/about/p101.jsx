import { Frame, PageTitle, SectionTitle } from "@/components/site/text";
import { Listings } from "@/components/about/listings";
import { resolveLink, summarizeEntry } from "@/lib/pages";
import { Explorer } from "@/components/about/explorer";
import { ABOUT_COLUMNS, TIMELINE } from "@/data/about";
import { SayHi } from "@/components/site/say-hi";

export function AboutPage() {
  const folders = ABOUT_COLUMNS.map(({ files, page, ...column }) => ({
    ...column,
    ...resolveLink({ page }),
    items: files.map(summarizeEntry),
  }));
  const timeline = TIMELINE.map(({ to, ...item }) => {
    const link = resolveLink(to);
    return { ...item, href: link.href ?? null, page: link.number ?? null };
  });

  return (
    <Frame data-face="about" className="flex flex-col gap-y-20 pt-8">
      <section aria-labelledby="101">
        <PageTitle
          id="101"
          number={101}
          title="About"
          color="blue"
          face="about"
        />
      </section>

      <section className="flex flex-col">
        <Explorer folders={folders} />
      </section>

      <section
        aria-labelledby="timeline-heading"
        className="flex flex-col gap-y-5"
      >
        <SectionTitle
          id="timeline-heading"
          title="Timeline"
          color="blue"
          meta="2019 - NOW"
        />
        <Listings items={timeline} />
      </section>

      <SayHi />
    </Frame>
  );
}
