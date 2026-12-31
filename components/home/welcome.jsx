import Image from "next/image";
import { DirectoryList, directoryRow } from "@/components/site/directory-list";
import { SectionTitle } from "@/components/site/section-title";
import { FIXED_PAGES } from "@/data/pages";

export function Welcome() {
  const pages = FIXED_PAGES.filter((page) => page.path !== "/");

  return (
    <div className="grid items-center gap-x-16 gap-y-12 px-5 pt-8 pb-16 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:px-12 lg:pt-14 lg:pb-26">
      <div className="flex min-w-0 flex-col gap-y-8">
        <h1>
          <Image
            src="/images/sidd-wordmark.svg"
            alt="Sidd"
            width={776}
            height={200}
            loading="eager"
            fetchPriority="high"
            unoptimized
            draggable={false}
            className="block h-auto w-full select-none"
          />
        </h1>
        <p className="text-section-title leading-snug font-medium">
          I code, film, and am a theatrical lighting technician.
        </p>
        <p className="text-muted text-body-large leading-snug">
          Software development, web development, filmmaking and lighting design
          in Portland, Oregon.
        </p>
      </div>

      <nav aria-labelledby="index-heading" className="min-w-0">
        <SectionTitle id="index-heading" title="Index" />
        <DirectoryList
          rows={pages.map(directoryRow)}
          className="pt-3"
          rowClassName="py-0.5"
        />
      </nav>
    </div>
  );
}
