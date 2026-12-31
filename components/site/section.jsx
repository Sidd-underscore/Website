"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { SECTION_TITLE } from "@/components/site/text";
import { DitherTrail, Ruler, Truss } from "@/components/ui/pixel-art";

function Meta({ className, children }) {
  return children ? (
    <span className={cn("pixel text-mute shrink-0", className)}>
      {children}
    </span>
  ) : null;
}

function CodeHead({ id, title, meta }) {
  return (
    <div className="-mx-1 flex justify-between gap-x-4 md:-mx-2">
      <h2
        id={id}
        className={cn(
          SECTION_TITLE,
          "font-pixel bg-ink text-green -translate-y-1/2 px-1 leading-none font-normal",
        )}
      >
        {title}
      </h2>
      <Meta className="bg-ink h-fit -translate-y-1/2 px-1.5">{meta}</Meta>
    </div>
  );
}

function LightsHead({ id, title, meta }) {
  return (
    <div>
      <Truss className="text-neutral-700" />
      <div className="flex items-end gap-x-3 pb-3">
        <h2
          id={id}
          className={cn(
            SECTION_TITLE,
            "font-poster text-yellow flex-1 pt-3 font-normal normal-case",
          )}
        >
          {title}
        </h2>
        <Meta>{meta}</Meta>
      </div>
    </div>
  );
}

function FilmHead({ id, title, meta }) {
  return (
    <div className="text-magenta">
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

function AboutHead({ id, title, meta }) {
  return (
    <div className="text-blue mb-3 flex items-stretch">
      <h2
        id={id}
        className={cn(SECTION_TITLE, "bg-blue text-paper shrink-0 px-3 py-1.5")}
      >
        {title}
      </h2>
      <DitherTrail className="flex-1" />
      <Meta className="self-center pl-3">{meta}</Meta>
    </div>
  );
}

function SiteHead({ id, title, meta, page }) {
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

const HEADS = {
  "/about": AboutHead,
  "/coding": CodeHead,
  "/lightshows": LightsHead,
  "/film": FilmHead,
};

export function Section({
  id,
  title,
  meta,
  page,
  className,
  children,
  ...props
}) {
  const Head = HEADS[usePathname()] ?? SiteHead;
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "flex min-w-0 flex-col",
        Head === CodeHead && "border-green/50 mt-3 border-2 px-3 pb-1 md:px-5",
        className,
      )}
      {...props}
    >
      <Head id={id} title={title} meta={meta} page={page} />
      {children}
    </section>
  );
}

export function Toolbar({ ref, children }) {
  return (
    <div
      ref={ref}
      className="border-edge flex flex-wrap items-center gap-2 border-b-2 border-dotted pb-3"
    >
      {children}
    </div>
  );
}
