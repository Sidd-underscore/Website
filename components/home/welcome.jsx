import { FIXED_PAGES } from "@/data/pages";
import { Wordmark } from "@/components/site/wordmark";
import { PageRows, SectionTitle, pageRow } from "@/components/site/text";
import { WinFrame } from "@/components/ui/win-frame";

export function Welcome() {
  const pages = FIXED_PAGES.filter((page) => page.number !== 100);

  return (

      <div className="grid items-center gap-x-16 gap-y-12 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:px-12 lg:py-14">
        <div className="flex min-w-0 flex-col gap-y-8">
          <h1>
            <span className="sr-only">Sidd</span>
            <Wordmark eager />
          </h1>
          <p className="text-2xl leading-snug lg:text-3xl font-medium">
            I code, film, and am a theatrical lighting technician.
          </p>
          <p className="text-mute text-body-lg leading-snug">
            Software development, web development, filmmaking and lighting
            design in Portland, Oregon.
          </p>
        </div>

        <nav aria-labelledby="index-heading" className="min-w-0">
          <SectionTitle id="index-heading" title="Index" />
          <PageRows
            rows={pages.map(pageRow)}
            className="pt-3"
            rowClassName="py-[0.15em]"
          />
        </nav>
      </div>
  );
}
