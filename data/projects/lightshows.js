import { TECHNOLOGIES } from "@/data/technologies";
import teaser from "@/public/images/projects/lightshows/snapshots/2-pulpo-rainbow.jpg";

export const lightshows = {
  id: "lightshows",
  name: "Lightshows",
  description: "Making lights sync to music.",
  types: ["lighting", "video"],
  technologies: [
    TECHNOLOGIES.capture,
    TECHNOLOGIES.etcEos,
    TECHNOLOGIES.daVinciResolve,
  ],
  projectPath: "/lightshows",
  featuredImage: teaser,
  featuredImageAlt:
    "A concert stage with an octopus-shaped rig lit in pink, green and yellow above a crowd",
};
