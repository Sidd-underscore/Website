import NextLink from "next/link";
import { SECTION_TITLE } from "@/components/site/section-title";
import { DitherTrail, Ruler, Truss } from "@/components/ui/pixel-art";
import { cn } from "@/lib/utils";

function Meta({ className, children }) {
  if (!children) return null;
  return (
    <span className={cn("pixel text-muted shrink-0", className)}>
      {children}
    </span>
  );
}

function CodeHeading({ id, title, meta }) {
  return (
    <div className="-mx-1 flex justify-between gap-x-4 md:-mx-2">
      <h2
        id={id}
        className={cn(
          SECTION_TITLE,
          "font-pixel bg-ink text-green-11 -translate-y-1/2 px-1 leading-none font-normal",
        )}
      >
        {title}
      </h2>
      <Meta className="bg-ink h-fit -translate-y-1/2 px-1.5">{meta}</Meta>
    </div>
  );
}

function LightsHeading({ id, title, meta }) {
  return (
    <div>
      <Truss className="text-line" />
      <div className="flex items-end gap-x-3 pb-3">
        <h2
          id={id}
          className={cn(
            SECTION_TITLE,
            "font-poster text-yellow-9 flex-1 pt-3 font-normal normal-case",
          )}
        >
          {title}
        </h2>
        <Meta>{meta}</Meta>
      </div>
    </div>
  );
}

function FilmHeading({ id, title, meta }) {
  return (
    <div className="text-pink-11">
      <Ruler className="opacity-50" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 pt-3 pb-3">
        <h2 id={id} className={cn(SECTION_TITLE, "tracking-[0.12em]")}>
          {title}
        </h2>
        <Meta>{meta}</Meta>
      </div>
    </div>
  );
}

function AboutHeading({ id, title, meta }) {
  return (
    <div className="text-indigo-9 mb-3 flex items-stretch">
      <h2
        id={id}
        className={cn(
          SECTION_TITLE,
          "bg-indigo-9 text-paper shrink-0 px-3 py-1.5",
        )}
      >
        {title}
      </h2>
      <DitherTrail className="flex-1" />
      <Meta className="self-center pl-3">{meta}</Meta>
    </div>
  );
}

function SiteHeading({ id, title, meta, page }) {
  return (
    <div className="mb-2 flex items-center gap-x-4">
      <h2 id={id} className={SECTION_TITLE}>
        {title}
      </h2>
      <Meta>{meta}</Meta>
      {page ? (
        <NextLink
          href={page.path}
          className="pixel bg-paper text-ink hover:bg-fill-hover hover:text-fill-hover-text hand-none shrink-0 px-1.5"
        >
          P{page.number}
          <span className="sr-only">, {page.title}</span>
        </NextLink>
      ) : null}
    </div>
  );
}

const HEADINGS = {
  site: SiteHeading,
  about: AboutHeading,
  code: CodeHeading,
  lights: LightsHeading,
  film: FilmHeading,
};

export function Section({
  theme = "site",
  id,
  title,
  meta,
  page,
  className,
  children,
  ...props
}) {
  const Heading = HEADINGS[theme];
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "flex min-w-0 flex-col",
        theme === "code" && "border-green-8 mt-3 border-2 px-3 pb-1 md:px-5",
        className,
      )}
      {...props}
    >
      <Heading id={id} title={title} meta={meta} page={page} />
      {children}
    </section>
  );
}
