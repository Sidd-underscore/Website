import { ChicagoPlayer } from "@/components/film/chicago-player";
import { Link } from "@/components/ui/link";
import { CHICAGO } from "@/data/films";

export const chicagoTheMusical = {
  id: "chicago-the-musical",
  name: "Chicago the Musical",
  description: CHICAGO.description,
  types: ["video", "film"],
  technologies: [],
  url: CHICAGO.url,
  featuredImage: { src: CHICAGO.poster },
  featuredImageName: "chicago-poster.jpg",
  featuredImageAlt:
    "The Chicago poster, with two performers back to back in front of the title",
  story: (
    <>
      <h2>Watch the film</h2>
      <div className="not-prose mb-6">
        <ChicagoPlayer sizes="100vw" />
      </div>
      <p>
        The full movie is free to{" "}
        <Link href={CHICAGO.download.url}>download from Dropbox</Link> (
        {CHICAGO.download.size}).
      </p>
    </>
  ),
};
