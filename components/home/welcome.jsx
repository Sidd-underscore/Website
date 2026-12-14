import { FIXED_PAGES } from "@/data/pages";
import { Wordmark } from "@/components/site/wordmark";
import { PageRow, SectionTitle } from "@/components/site/text";
import { WinFrame } from "@/components/ui/win-frame";
import { Sprite } from "@/components/ui/sprite";

/*
  The top of the index as Windows 98's Welcome screen: one window with the
  wordmark and the lede on its black screen, beside the index of every page.
  The status bar counts the pages the way Explorer counts objects.
*/

export function Welcome() {
  const pages = FIXED_PAGES.filter((page) => page.number !== 100);

  return (
    <WinFrame
      as="section"
      title="SIDD.STUDIO"
      icon={<Sprite name="site-icon" width="16px" height="16px" className="shrink-0" />}
      status={[`${pages.length} object(s)`, "P100"]}
      bodyClassName="win-screen"
      className="text-paper"
    >
      <div className="grid items-center gap-x-16 gap-y-12 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:px-12 lg:py-14">
        <div className="flex min-w-0 flex-col gap-y-8">
          <h1>
            <span className="sr-only">Sidd</span>
            <Wordmark eager />
          </h1>
          <p className="text-[clamp(1.4rem,1rem+1.3vw,2rem)] leading-snug font-medium">
            I code, film, and am a theatrical lighting technician.
          </p>
        </div>

        <nav aria-labelledby="index-heading" className="min-w-0">
          <SectionTitle id="index-heading" title="Index" />
          <ul className="pt-3">
            {pages.map((page) => (
              <li key={page.number}>
                <PageRow
                  href={page.path}
                  label={page.title.toUpperCase()}
                  number={page.number}
                  color={page.color}
                  external={page.external}
                  className="py-[0.15em]"
                />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </WinFrame>
  );
}
