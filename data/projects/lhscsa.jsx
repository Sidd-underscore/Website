import { PhotoGallery } from "@/components/ui/photo-gallery";
import { TECHNOLOGIES } from "@/data/technologies";
import about from "@/public/images/projects/lhscsa/lhscsa-about-light.png";
import bento from "@/public/images/projects/lhscsa/lhscsa-bento-light.png";
import splash from "@/public/images/projects/lhscsa/lhscsa-splash-light.png";

export const lhscsa = {
  id: "lhscsa",
  name: "Lincoln HS Computer Science Association",
  description:
    "I designed and coded the website of Lincoln High School's Computer Science Association.",
  types: ["design", "coding", "web app"],
  technologies: [TECHNOLOGIES.nextJs, TECHNOLOGIES.tailwindCss],
  url: "https://lhscsa.sidd.studio",
  featuredImage: splash,
  featuredImageAlt:
    "The association's home page, with its name in purple, a sign-up field and three feature cards",
  story: (
    <>
      <p>
        I designed and coded the website of Lincoln High School&apos;s Computer
        Science Association. This was a fun exercise to try and blend brutalist
        design with a modern website, and I think it turned out pretty well.
      </p>

      <p>
        The website includes an interactive features section, or
        &quot;bento&quot; section, an email collection system (that runs using
        Discord webhooks), an about page, and more (including a secret page!).
      </p>

      <h2>Screenshots</h2>
      <PhotoGallery
        photos={[
          {
            src: splash,
            alt: "The association's home page, with its name in purple, a sign-up field and three feature cards",
          },
          {
            src: bento,
            alt: "The features section, a grid of cards about collaboration, competitions, workshops and events",
          },
          {
            src: about,
            alt: "The About Us page, with details about club meetings and a sign-up field",
          },
        ]}
      />
    </>
  ),
};
