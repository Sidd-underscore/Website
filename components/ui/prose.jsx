import Image from "next/image";
import { LoopingVideo } from "@/components/ui/looping-video";
import { cn } from "@/lib/utils";

const BODY_TEXT =
  "prose prose-screen text-body-large max-w-none leading-[1.65]";

const SECTION_HEADINGS =
  "prose-h2:mt-14 prose-h2:mb-4 prose-h2:text-section-title prose-h2:leading-[1.1] prose-h2:font-bold prose-h2:uppercase";

const CHECKERED_LINE_AFTER_SECTION_HEADINGS =
  "prose-h2:flex prose-h2:items-center prose-h2:gap-x-3 prose-h2:after:checker-edge prose-h2:after:h-[8px] prose-h2:after:min-w-0 prose-h2:after:flex-1 prose-h2:after:bg-size-[8px_8px] prose-h2:after:content-['']";

const SMALL_HEADINGS =
  "prose-h3:mt-10 prose-h3:mb-2.5 prose-h3:text-entry-title prose-h3:leading-tight prose-h3:font-bold";

const LINKS =
  "prose-a:font-normal prose-a:decoration-1 prose-a:underline-offset-4 prose-a:hover:bg-cyan-9 prose-a:hover:text-ink prose-a:hover:no-underline";

const ARROW_AFTER_LINKS_TO_OTHER_SITES =
  "prose-a:[&[href^=http]]:after:ml-1 prose-a:[&[href^=http]]:after:inline-block prose-a:[&[href^=http]]:after:content-['↗']";

const LISTS = "prose-ul:list-['✦__']";

const CODE =
  "prose-code:text-[1em] prose-code:wrap-anywhere prose-code:[font-size-adjust:0.52] prose-code:before:content-none prose-code:after:content-none";

const PROSE = cn(
  BODY_TEXT,
  SECTION_HEADINGS,
  CHECKERED_LINE_AFTER_SECTION_HEADINGS,
  SMALL_HEADINGS,
  LINKS,
  ARROW_AFTER_LINKS_TO_OTHER_SITES,
  LISTS,
  CODE,
);

export function Prose({ children }) {
  return <article className={PROSE}>{children}</article>;
}

export function Caption({ as: Tag = "p", children }) {
  return (
    <Tag className="not-prose font-pixel text-caption text-muted mt-2.5 mb-8 leading-[1.3]">
      {children}
    </Tag>
  );
}

export function Figure({ caption, video = false, alt, ...media }) {
  const className = "border-paper h-auto w-full border-2";
  return (
    <figure className="not-prose my-8">
      {video ? (
        <LoopingVideo className={className} {...media} />
      ) : (
        <Image alt={alt} sizes="100vw" className={className} {...media} />
      )}
      {caption ? <Caption as="figcaption">{caption}</Caption> : null}
    </figure>
  );
}
