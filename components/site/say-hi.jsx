import { cn } from "@/lib/utils";
import { SITE } from "@/data/site.mjs";
import { PageRow, buttonClass } from "@/components/site/text";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { GlobeMark } from "@/components/ui/y2k-mark";

export function SayHi() {
  return (
    <section
      aria-labelledby="say-hi"
      className="ground-blue relative overflow-hidden px-[var(--gutter)] py-8"
    >
      <div className="flex min-w-0 flex-col items-start gap-y-5">
        <h2
          id="say-hi"
          className="poster flex items-center gap-x-[0.2em] text-[clamp(4.5rem,2.5rem+8vw,10rem)]"
        >
          Say hello ˙ ͜ʟ˙
        </h2>
        <p className="text-body-lg max-w-[48ch] leading-snug">
          I&apos;m always down to talk or make cool stuff.
        </p>
        <a
          href={"mailto:" + SITE.email}
          className={cn(buttonClass("solid", "yellow"), "normal-case")}
        >
          <PixelIcon name="mail" />
          {SITE.email}
        </a>
      </div>

      <ul className="pt-6 self-end">
        <li>
          <PageRow
            href="/work"
            label="WORK HISTORY"
            number="600"
            color="paper"
          />
        </li>
        <li>
          <PageRow
            href="/projects"
            label="ALL PROJECTS"
            number="500"
            color="yellow"
          />
        </li>
      </ul>
      <GlobeMark className="absolute top-6 right-[var(--gutter)] text-[clamp(2rem,1.4rem+2vw,3.4rem)]" />
    </section>
  );
}
