import Image from "next/image";
import { cn } from "@/lib/utils";
import { LoopVideo } from "@/components/ui/loop-video";

const PROSE = cn(
  "prose prose-screen text-body-lg max-w-none leading-[1.65]",
  "prose-h2:mt-[2.2em] prose-h2:mb-[0.6em] prose-h2:text-2xl prose-h2:leading-[1.1] prose-h2:font-bold prose-h2:uppercase",
  // A rule of checks runs out from each heading to the edge.
  "prose-h2:flex prose-h2:items-center prose-h2:gap-x-3 prose-h2:after:checker-edge prose-h2:after:h-[8px] prose-h2:after:min-w-0 prose-h2:after:flex-1 prose-h2:after:bg-size-[8px_8px] prose-h2:after:content-['']",
  "prose-h3:mt-[2em] prose-h3:mb-[0.5em] prose-h3:text-title prose-h3:leading-tight prose-h3:font-bold",
  "prose-a:font-normal prose-a:decoration-1 prose-a:underline-offset-[0.2em] prose-a:hover:bg-cyan prose-a:hover:text-ink prose-a:hover:no-underline",
  // ↗ A link that leaves the site says so.
  "prose-a:[&[href^=http]]:after:ml-[0.2em] prose-a:[&[href^=http]]:after:inline-block prose-a:[&[href^=http]]:after:content-['↗']",
  "prose-ul:list-['✦__'] prose-code:before:content-none prose-code:after:content-none",
);

export function Prose({ as: Tag = "div", className, ...props }) {
  return <Tag className={cn(PROSE, className)} {...props} />;
}

export function Caption({ as: Tag = "p", className, ...props }) {
  return (
    <Tag
      className={cn(
        "not-prose font-pixel text-caption text-mute mt-[0.6em] mb-[2em] leading-[1.3]",
        className,
      )}
      {...props}
    />
  );
}

export function Figure({ caption, video = false, ...media }) {
  const Media = video ? LoopVideo : Image;
  return (
    <figure className="not-prose my-[1.75em]">
      <Media className="border-paper h-auto w-full border-2" {...media} />
      {caption ? <Caption as="figcaption">{caption}</Caption> : null}
    </figure>
  );
}
