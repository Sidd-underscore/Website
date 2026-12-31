import { DirectoryList, directoryRow } from "@/components/site/directory-list";
import { PageFrame } from "@/components/site/page-frame";
import { SayHello } from "@/components/site/say-hello";
import { Grille } from "@/components/ui/pixel-art";
import { INFORMATION_PAGES } from "@/data/pages";
import { SOCIALS } from "@/data/site";

export function SiteFooter() {
  return (
    <footer>
      <PageFrame className="pb-24">
        <SayHello />
      </PageFrame>

      <div className="hand-none bg-windows text-ink shadow-windows-raised focus-dotted-ink pt-3 pb-16">
        <PageFrame className="flex flex-col gap-y-5">
          <Grille />
          <div className="flex flex-col gap-y-3">
            <nav aria-label="Elsewhere">
              <DirectoryList
                rows={SOCIALS}
                surface="windows"
                rowClassName="py-0.5"
              />
            </nav>
            <nav aria-label="About this site">
              <DirectoryList
                rows={INFORMATION_PAGES.map(directoryRow)}
                surface="windows"
                rowClassName="py-0.5"
              />
            </nav>
          </div>
        </PageFrame>
      </div>
    </footer>
  );
}
