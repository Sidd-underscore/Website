import { PageFrame } from "@/components/site/page-frame";
import { PageTitle } from "@/components/site/page-title";
import { SectionTitle } from "@/components/site/section-title";

export function InformationPage({ number, content, meta, children }) {
  return (
    <PageFrame className="flex flex-col gap-y-12 pt-8">
      <PageTitle number={number} title={content.title}>
        <p className="text-lead leading-snug font-medium">{content.intro}</p>
        {meta ? <p className="text-muted text-sm">{meta}</p> : null}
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
              className="text-muted text-body-large leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </PageFrame>
  );
}
