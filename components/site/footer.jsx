import NextLink from "next/link";
import { Wordmark } from "@/components/site/wordmark";
import { Frame, PageRows, pageRow } from "@/components/site/text";
import { Grille } from "@/components/ui/pixel-art";
import { SOCIALS } from "@/data/site.mjs";
import { INFO_PAGES } from "@/data/pages";
import { buildDirectory } from "@/lib/pages";

// Every page you can key in; the status screens don't count.
const pageCount = buildDirectory().filter((page) => !page.hidden).length;

export function SiteFooter() {
  return (
    <footer className="bg-win text-ink shadow-win-raised focus-dotted-ink pt-3 pb-16">
      <Frame className="flex flex-col gap-y-5">
        <Grille />
        <div className="flex flex-col gap-y-3">
          <nav aria-label="Elsewhere">
            <PageRows rows={SOCIALS} wrapDetail casing rowClassName="py-0.5" />
          </nav>
          <nav aria-label="About this site">
            <PageRows
              rows={INFO_PAGES.map(pageRow)}
              casing
              rowClassName="py-0.5"
            />
          </nav>
        </div>
      </Frame>
    </footer>
  );
}
