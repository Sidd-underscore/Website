import { FilmPage } from "@/components/film/p400";
import { Projects } from "@/components/home/projects";
import { Work } from "@/components/home/work";
import { Frame, PageTitle } from "@/components/site/text";
import { Link } from "@/components/ui/link";

export const metadata = {
  title: "Film",
  description:
    "Sidd's film and video work: Hole in the Sock Films production company, projections for Lincoln High School's Amélie, church livestreams and lightshow renders.",
};

export default function FilmRoute() {
  return (
    <Frame data-face="film" className="flex flex-col gap-y-20 pt-8">
      <PageTitle number={400} title="Film" color="magenta" face="film">
        <p className="text-mute text-lg">
          I make movies, projection systems, livestreams, and lightshows. In 2026, I created a production company with my best friend called &quot;Hole in the Sock Films&quot; (<Link href="https://films.sidd.studio">films.sidd.studio</Link>), specializing in making video production for live events, movies, documentaries, short films, and more.
        </p>
      </PageTitle>
      <FilmPage />
      <Projects defaultProjectTypes={["video"]} />
      <Work title="Film work" defaultWorkTypes={["livestreaming", "projections"]} />
    </Frame>
  );
}
