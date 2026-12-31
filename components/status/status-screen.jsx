import { DirectoryList, directoryRow } from "@/components/site/directory-list";
import { PageFrame } from "@/components/site/page-frame";
import { PageTitle } from "@/components/site/page-title";
import { SectionTitle } from "@/components/site/section-title";
import { MissingPageMessage } from "@/components/status/missing-page-message";
import { MosaicText } from "@/components/status/mosaic-text";
import { FIXED_PAGES } from "@/data/pages";
import { TEXT_COLOR } from "@/lib/colors";

export function StatusScreen({
  number,
  color,
  title,
  illustration,
  directoryTitle = "Directory",
  directoryPages = FIXED_PAGES,
  children,
}) {
  return (
    <PageFrame className="flex flex-col gap-y-12 pt-8">
      <PageTitle subpage number={number} title={title} color={color} />
      <div className="grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="flex min-w-0 flex-col gap-y-6">
          <div className="w-full max-w-160">
            {illustration ?? (
              <MosaicText text={String(number)} className={TEXT_COLOR[color]} />
            )}
          </div>
          {children}
        </div>
        <nav aria-labelledby="directory-heading" className="min-w-0">
          <SectionTitle id="directory-heading" title={directoryTitle} />
          <DirectoryList
            rows={directoryPages.map(directoryRow)}
            className="pt-2"
          />
        </nav>
      </div>
    </PageFrame>
  );
}

export function NotFoundScreen(props) {
  return (
    <StatusScreen number={404} color="indigo" {...props}>
      <MissingPageMessage />
    </StatusScreen>
  );
}
