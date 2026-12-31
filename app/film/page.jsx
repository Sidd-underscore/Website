import { ChicagoPlayer } from "@/components/film/chicago-player";
import { Projects } from "@/components/listings/projects";
import { Work } from "@/components/listings/work";
import { DirectoryList } from "@/components/site/directory-list";
import { PageFrame } from "@/components/site/page-frame";
import { PageIntro, PageTitle } from "@/components/site/page-title";
import { Section } from "@/components/site/section";
import { Link } from "@/components/ui/link";
import { CHICAGO, HOLE_IN_THE_SOCK_URL } from "@/data/films";

export const metadata = {
  title: "Film",
  description:
    "Sidd's film and video work: Hole in the Sock Films production studio, projections for Lincoln High School's Amélie, church livestreams and lightshow renders.",
};

const LINKS = [
  {
    href: CHICAGO.url,
    label: "Watch Chicago on films.sidd.studio",
    number: "Open",
    color: "pink",
  },
  {
    href: CHICAGO.download.url,
    label: "Download the movie for free",
    number: "Open",
  },
  {
    href: HOLE_IN_THE_SOCK_URL,
    label: "Hole in the Sock Films",
    number: "Open",
  },
];

export default function FilmPage() {
  return (
    <PageFrame theme="film" className="flex flex-col gap-y-20 pt-8">
      <PageTitle number={400} title="Film" theme="film">
        <PageIntro>
          I make movies, projection systems, livestreams, and lightshows. In
          2026, I created a production studio with my best friend called
          &quot;Hole in the Sock Films&quot; (
          <Link href={HOLE_IN_THE_SOCK_URL}>films.sidd.studio</Link>),
          specializing in video production for live events, movies,
          documentaries, short films, and more.
        </PageIntro>
      </PageTitle>

      <Section
        theme="film"
        id="hole-in-the-sock-heading"
        title="Hole in the Sock Films"
        meta="FILMS.SIDD.STUDIO"
      >
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <ChicagoPlayer eager />
          <div className="flex min-w-0 flex-col gap-y-4">
            <h3 className="text-entry-title leading-tight font-bold">
              {CHICAGO.heading}
            </h3>
            <p className="text-muted">{CHICAGO.description}</p>
            <DirectoryList rows={LINKS} rowClassName="-mx-1" />
          </div>
        </div>
      </Section>

      <Projects theme="film" title="Video Projects" types={["video"]} />
      <Work
        theme="film"
        title="Film work"
        types={["livestreaming", "projections"]}
      />
    </PageFrame>
  );
}
