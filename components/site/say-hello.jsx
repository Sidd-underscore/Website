import Image from "next/image";
import { DirectoryList } from "@/components/site/directory-list";
import { Button } from "@/components/ui/button";
import { PixelFrame } from "@/components/ui/pixel-art";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { SITE } from "@/data/site";

const LINKS = [
  { href: "/work", label: "Work history", number: 600 },
  { href: "/projects", label: "All projects", number: 500 },
];

export function SayHello() {
  return (
    <section
      aria-labelledby="say-hello-heading"
      className="bg-indigo-9 text-paper focus-solid-paper relative overflow-hidden px-8 py-10 [--color-row-hover:var(--black-a3)] md:px-12 md:py-12"
    >
      <PixelFrame className="inset-[8px] md:inset-[12px]" />
      <div className="flex min-w-0 flex-col items-start gap-y-5">
        <div className="flex w-full items-start justify-between gap-x-4">
          <h2
            id="say-hello-heading"
            className="even-capitals font-poster text-subpage-title max-w-full shrink-0 leading-none"
          >
            Say hello
          </h2>
          <Image
            src="/images/globe.svg"
            alt=""
            width={84}
            height={42}
            className="h-auto w-16 min-w-0 md:w-20 lg:w-24"
          />
        </div>
        <p className="text-body-large max-w-md leading-snug">
          I&apos;m always ready to talk or make cool stuff.
        </p>
        <Button
          href={`mailto:${SITE.email}`}
          color="paper"
          className="normal-case"
        >
          <PixelIcon name="mail" />
          {SITE.email}
        </Button>
      </div>

      <DirectoryList rows={LINKS} className="pt-6" />
    </section>
  );
}
