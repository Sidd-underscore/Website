import { FilmPage } from "@/components/film/p400";
import { Projects } from "@/components/home/projects";
import { Work } from "@/components/home/work";
import { Frame, Intro, PageTitle } from "@/components/site/text";
import { Link } from "@/components/ui/link";

export const metadata = {
  title: "Film",
  description:
    "Sidd's film and video work: Hole in the Sock Films production studio, projections for Lincoln High School's Amélie, church livestreams and lightshow renders.",
};

export default function FilmRoute() {
  return (
    <Frame face="film" className="flex flex-col gap-y-20 pt-8">
      <PageTitle number={400} title="Film" face="film">
        <Intro>
          I make movies, projection systems, livestreams, and lightshows. In 2026, I created a production studio with my best friend called &quot;Hole in the Sock Films&quot; (<Link href="https://films.sidd.studio">films.sidd.studio</Link>), specializing in video production for live events, movies, documentaries, short films, and more.
        </Intro>
      </PageTitle>
      <FilmPage />
      <Projects title="Video Projects" defaultProjectTypes={["video"]} />
      <Work title="Film work" defaultWorkTypes={["livestreaming", "projections"]} />
    </Frame>
  );
}
