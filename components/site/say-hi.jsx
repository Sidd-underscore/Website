import { SITE } from "@/data/site.mjs";
import { PageRows } from "@/components/site/text";
import { Button } from "@/components/ui/button";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { GlobeMark } from "@/components/ui/y2k-mark";

const ROWS = [
  { href: "/work", label: "WORK HISTORY", number: 600 },
  { href: "/projects", label: "ALL PROJECTS", number: 500, color: "yellow" },
];

export function SayHi() {
  return (
    <section
      aria-labelledby="say-hi"
      className="bg-blue text-paper relative overflow-hidden px-(--gutter) py-8"
    >
      <div className="flex min-w-0 flex-col items-start gap-y-5">
        <h2
          id="say-hi"
          className="font-poster text-7xl leading-[0.82] md:text-8xl lg:text-9xl 2xl:text-[10rem]"
        >
          Say hello
        </h2>
        <p className="text-body-lg max-w-[48ch] leading-snug">
          I&apos;m always ready to talk or make cool stuff.
        </p>
        <Button href={"mailto:" + SITE.email} className="normal-case">
          <PixelIcon name="mail" />
          {SITE.email}
        </Button>
      </div>

      <PageRows rows={ROWS} className="pt-6" />
      <GlobeMark className="absolute top-6 right-(--gutter) text-3xl md:text-4xl lg:text-5xl" />
    </section>
  );
}
