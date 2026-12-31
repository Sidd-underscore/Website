import { PhotoGallery } from "@/components/ui/photo-gallery";
import { TECHNOLOGIES } from "@/data/technologies";
import audioFooterDark from "@/public/images/projects/purai/purai-audio-footer-dark.png";
import audioFooterLight from "@/public/images/projects/purai/purai-audio-footer-light.png";
import chatCompletionsDark from "@/public/images/projects/purai/purai-chat-completions-dark.png";
import chatCompletionsLight from "@/public/images/projects/purai/purai-chat-completions-light.png";
import errorReferenceDark from "@/public/images/projects/purai/purai-error-reference-dark.png";
import errorReferenceLight from "@/public/images/projects/purai/purai-error-reference-light.png";
import featuresDark from "@/public/images/projects/purai/purai-features-dark.png";
import featuresLight from "@/public/images/projects/purai/purai-features-light.png";
import flexibleUsageDark from "@/public/images/projects/purai/purai-flexible-usage-dark.png";
import flexibleUsageLight from "@/public/images/projects/purai/purai-flexible-usage-light.png";
import homepageDark from "@/public/images/projects/purai/purai-homepage-dark.png";
import homepageLight from "@/public/images/projects/purai/purai-homepage-light.png";
import modelListDark from "@/public/images/projects/purai/purai-model-list-dark.png";
import modelListLight from "@/public/images/projects/purai/purai-model-list-light.png";
import pythonInitializingDark from "@/public/images/projects/purai/purai-python-initializing-dark.png";
import pythonInitializingLight from "@/public/images/projects/purai/purai-python-initializing-light.png";

export const purAi = {
  id: "pur-ai",
  name: "PurAI's Website",
  description:
    "I designed a documentation-first website for PurAI with a polished visual system, strong hierarchy, and a more distinctive brand presence.",
  types: ["design", "coding", "web app"],
  technologies: [TECHNOLOGIES.tailwindCss, TECHNOLOGIES.nextJs],
  url: "https://purai.sidd.studio",
  featuredImage: homepageLight,
  featuredImageAlt:
    "PurAI's home page in light mode, titled “AI, for free”, with a Get Started button",
  story: (
    <>
      <blockquote>
        This project has been shut down. The website is still up and running,
        but the service advertised no longer exists.
      </blockquote>

      <p>
        PurAI was designed as a documentation-first product experience: clear
        navigation, predictable content hierarchy, and a layout that made
        technical information feel approachable without losing precision. I
        wanted it to feel calm and refined, with subtle cues inspired by
        Apple&apos;s attention to spacing, typography, and restraint, while
        still keeping a strong visual identity of its own.
      </p>

      <p>
        The system leans on soft depth, rounded surfaces, and careful contrast
        so the interface stays readable in both light and dark modes. I also
        paid close attention to the smaller details that make a docs site feel
        credible: consistent code presentation, clear sectioning, and a simple
        presentation style to present information clearly.
      </p>

      <h2>Screenshots</h2>
      <PhotoGallery
        photos={[
          {
            src: homepageLight,
            alt: "PurAI's home page in light mode, titled “AI, for free”, with a Get Started button",
          },
          { src: homepageDark, alt: "PurAI's home page in dark mode" },
          {
            src: chatCompletionsLight,
            alt: "The documentation for chat completions in light mode, with a menu on the left and code samples",
          },
          {
            src: chatCompletionsDark,
            alt: "The documentation for chat completions in dark mode",
          },
          {
            src: pythonInitializingLight,
            alt: "The documentation for setting up the Python package in light mode, with a code sample",
          },
          {
            src: pythonInitializingDark,
            alt: "The documentation for setting up the Python package in dark mode",
          },
          {
            src: featuresLight,
            alt: "The features section in light mode, titled “Everything AI, one API.”",
          },
          {
            src: featuresDark,
            alt: "The features section in dark mode",
          },
          {
            src: audioFooterLight,
            alt: "The audio transcription feature and the footer in light mode",
          },
          {
            src: audioFooterDark,
            alt: "The audio transcription feature and the footer in dark mode",
          },
          {
            src: flexibleUsageLight,
            alt: "Feature cards for personalities, code packages, image generation and audio translation in light mode",
          },
          {
            src: flexibleUsageDark,
            alt: "Feature cards for personalities, code packages, image generation and audio translation in dark mode",
          },
          {
            src: errorReferenceLight,
            alt: "The error reference in light mode, with a table of common errors",
          },
          {
            src: errorReferenceDark,
            alt: "The error reference in dark mode",
          },
          {
            src: modelListLight,
            alt: "The documentation for listing available models in light mode, with a code sample",
          },
          {
            src: modelListDark,
            alt: "The documentation for listing available models in dark mode",
          },
        ]}
      />
    </>
  ),
};
