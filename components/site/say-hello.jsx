import Image from "next/image";
import { DirectoryList } from "@/components/site/directory-list";
import { Button } from "@/components/ui/button";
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
      className="bg-indigo-9 text-paper focus-solid-paper relative overflow-hidden px-(--gutter) py-8 [--color-row-hover:var(--black-a3)]"
    >
      <div className="flex min-w-0 flex-col items-start gap-y-5">
        <h2
          id="say-hello-heading"
          className="even-capitals font-poster text-subpage-title leading-none"
        >
          Say hello
        </h2>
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
      <Image
        src="/images/globe.svg"
        alt=""
        width={84}
        height={42}
        className="absolute top-6 right-(--gutter) h-8 w-16 md:h-10 md:w-20 lg:h-12 lg:w-24"
      />
    </section>
  );
}
