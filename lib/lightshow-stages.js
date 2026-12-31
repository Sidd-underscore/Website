import "server-only";
import fs from "node:fs";
import path from "node:path";

const RENDERS_URL = "/images/projects/lightshows/snapshots";
const RENDERS_DIRECTORY = path.join(process.cwd(), "public", RENDERS_URL);

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

const COVER_RENDERS = [
  "6-stadium-green",
  "4-structure-better-6",
  "3-isoknock-pink",
  "2-pulpo-rainbow",
];

function isImage(fileName) {
  return IMAGE_EXTENSIONS.includes(path.extname(fileName).toLowerCase());
}

function readRender(fileName) {
  const { name } = path.parse(fileName);
  const [stageNumber, stageName, ...look] = name.split("-");
  return {
    stageNumber: Number(stageNumber),
    stageName: stageName.toUpperCase(),
    name: `${stageName} / ${look.join(" ")}`.toUpperCase(),
    src: `${RENDERS_URL}/${encodeURIComponent(fileName)}`,
    isPlot: name.toLowerCase().includes("plot"),
    isCover: COVER_RENDERS.includes(name),
  };
}

function coverFirstPlotsLast(renders) {
  return [
    ...renders.filter((render) => render.isCover),
    ...renders.filter((render) => !render.isCover && !render.isPlot),
    ...renders.filter((render) => !render.isCover && render.isPlot),
  ];
}

function createStage(stageNumber) {
  const ownRenders = allRenders.filter(
    (render) => render.stageNumber === stageNumber,
  );
  return {
    id: String(stageNumber),
    name: ownRenders[0].stageName,
    renders: coverFirstPlotsLast(ownRenders).map(({ name, src, isPlot }) => ({
      name,
      src,
      isPlot,
    })),
  };
}

const allRenders = fs
  .readdirSync(RENDERS_DIRECTORY)
  .filter(isImage)
  .sort()
  .map(readRender);

const stageNumbers = [
  ...new Set(allRenders.map((render) => render.stageNumber)),
];

export const stages = stageNumbers
  .sort((first, second) => second - first)
  .map(createStage);
