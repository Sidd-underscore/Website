import { Section } from "@/components/site/section";
import { PageRows } from "@/components/site/text";
import { ChicagoPlayer } from "@/components/film/chicago-player";
import { CHICAGO, HOLE_IN_THE_SOCK_URL } from "@/data/films";

const LINKS = [
  {
    href: CHICAGO.url,
    label: "WATCH CHICAGO ON FILMS.SIDD.STUDIO",
    number: "OPEN",
    color: "magenta",
  },
  {
    href: CHICAGO.download.url,
    label: "DOWNLOAD THE MOVIE FOR FREE",
    number: "OPEN",
  },
  {
    href: HOLE_IN_THE_SOCK_URL,
    label: "HOLE IN THE SOCK FILMS",
    number: "OPEN",
  },
];

export function FilmPage() {
  return (
    <Section
      id="sock-heading"
      title="Hole in the Sock Films"
      meta="FILMS.SIDD.STUDIO"
    >
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <ChicagoPlayer />
        <div className="flex min-w-0 flex-col gap-y-4">
          <p className="text-lede leading-snug font-medium">
            {CHICAGO.heading}
          </p>
          <p className="text-mute">{CHICAGO.description}</p>
          <PageRows rows={LINKS} rowClassName="-mx-[0.5ch]" />
        </div>
      </div>
    </Section>
  );
}
