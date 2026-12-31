import { ChicagoPlayer } from "@/components/film/chicago-player";
import { Projects } from "@/components/home/projects";
import { Work } from "@/components/home/work";
import { Section } from "@/components/site/section";
import { Frame, Intro, PageRows, PageTitle } from "@/components/site/text";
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
    color: "magenta",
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
    <Frame face="film" className="flex flex-col gap-y-20 pt-8">
      <PageTitle number={400} title="Film" face="film">
        <Intro>
          I make movies, projection systems, livestreams, and lightshows. In
          2026, I created a production studio with my best friend called
          &quot;Hole in the Sock Films&quot; (
          <Link href={HOLE_IN_THE_SOCK_URL}>films.sidd.studio</Link>),
          specializing in video production for live events, movies,
          documentaries, short films, and more.
        </Intro>
      </PageTitle>

      <Section
        face="film"
        id="sock-heading"
        title="Hole in the Sock Films"
        meta="FILMS.SIDD.STUDIO"
      >
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <ChicagoPlayer />
          <div className="flex min-w-0 flex-col gap-y-4">
            <h3 className="text-title leading-tight font-bold">
              {CHICAGO.heading}
            </h3>
            <p className="text-mute">{CHICAGO.description}</p>
            <PageRows rows={LINKS} rowClassName="-mx-1" />
          </div>
        </div>
      </Section>

      <Projects face="film" title="Video Projects" types={["video"]} />
      <Work
        face="film"
        title="Film work"
        types={["livestreaming", "projections"]}
      />
    </Frame>
  );
}
