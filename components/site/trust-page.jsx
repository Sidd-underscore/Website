import { Frame, PageTitle, SectionTitle } from "@/components/site/text";

export function TrustPage({ number, content, meta, children }) {
  return (
    <Frame className="flex flex-col gap-y-12 pt-8">
      <PageTitle number={number} title={content.title}>
        <p className="text-lede leading-snug font-medium">{content.intro}</p>
        {meta ? <p className="text-mute text-sm">{meta}</p> : null}
      </PageTitle>
      {children}
      {content.sections.map((section) => (
        <section
          key={section.id}
          aria-labelledby={section.id}
          className="flex flex-col gap-y-3"
        >
          <SectionTitle id={section.id} title={section.title} />
          {section.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-mute text-body-lg leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </Frame>
  );
}
