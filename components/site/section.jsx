"use client";

import NextLink from "next/link";
import { cn } from "@/lib/utils";
import { useFace } from "@/components/site/face";
import { DitherTrail, Lamp, Ruler, Truss } from "@/components/ui/pixel-art";

const TITLE =
  "min-w-0 text-2xl leading-[1.05] font-bold uppercase sm:text-3xl lg:text-4xl";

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
        className="font-pixel bg-ink text-green min-w-0 -translate-y-1/2 px-[0.4ch] text-2xl leading-none uppercase sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      <Meta className="bg-ink h-fit -translate-y-1/2 px-[0.6ch]">{meta}</Meta>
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
          className="font-poster text-yellow min-w-0 flex-1 pt-3 text-4xl leading-[0.9] sm:text-5xl lg:text-6xl"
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
        <h2 id={id} className={cn(TITLE, "tracking-[0.12em]")}>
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
        className={cn(TITLE, "bg-blue text-paper shrink-0 px-3 py-1.5")}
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
      <h2 id={id} className={TITLE}>
        {title}
      </h2>
      <Meta>{meta}</Meta>
      {page ? (
        <NextLink
          href={page.path}
          aria-label={`${page.title}, page ${page.number}`}
          className="pixel bg-paper text-ink hover:bg-yellow shrink-0 px-[0.6ch]"
        >
          P{page.number}
        </NextLink>
      ) : null}
    </div>
  );
}

const HEADS = {
  code: CodeHead,
  lights: LightsHead,
  film: FilmHead,
  about: AboutHead,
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
  const face = useFace();
  const Head = HEADS[face] ?? SiteHead;
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "flex min-w-0 flex-col",
        face === "code" && "border-green/50 mt-3 border-2 px-3 pb-1 md:px-5",
        className,
      )}
      {...props}
    >
      <Head id={id} title={title} meta={meta} page={page} />
      {children}
    </section>
  );
}

export function Toolbar({ className, ...props }) {
  return (
    <div
      className={cn(
        "border-edge flex flex-wrap items-center gap-2 border-b-2 border-dotted pb-3",
        className,
      )}
      {...props}
    />
  );
}
