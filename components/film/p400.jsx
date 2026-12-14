import { PageRow, SectionTitle } from "@/components/site/text";
import { ChicagoPlayer } from "@/components/film/chicago-player";
import { CHICAGO, HOLE_IN_THE_SOCK_URL } from "@/data/films";

export function FilmPage() {
  return (
    <>
      <section aria-labelledby="sock-heading" className="flex flex-col gap-y-8">
        <SectionTitle
          id="sock-heading"
          title="Hole in the Sock Films"
          color="magenta"
          meta="FILMS.SIDD.STUDIO"
        />
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <ChicagoPlayer />
          <div className="flex min-w-0 flex-col gap-y-4">
            <p className="text-lede leading-snug font-medium">
              {CHICAGO.heading}
            </p>
            <p className="text-mute">
              {CHICAGO.description}
            </p>
            <ul>
              <li>
                <PageRow
                  href={CHICAGO.url}
                  label="WATCH CHICAGO ON FILMS.SIDD.STUDIO"
                  number="OPEN"
                  color="magenta"
                  className="-mx-[0.5ch]"
                />
              </li>
              <li>
                <PageRow
                  href={CHICAGO.download.url}
                  label={`DOWNLOAD THE MOVIE FOR FREE`}
                  number="OPEN"
                  color="paper"
                  className="-mx-[0.5ch]"
                />
              </li>
              <li>
                <PageRow
                  href={HOLE_IN_THE_SOCK_URL}
                  label="HOLE IN THE SOCK FILMS"
                  number="OPEN"
                  color="paper"
                  className="-mx-[0.5ch]"
                />
              </li>
            </ul>
          </div>
        </div>
      </section>




    </>
  );
}
