import "server-only";
import fs from "node:fs";
import path from "node:path";

const SNAPSHOT_DIRECTORY = path.join(
  process.cwd(),
  "public",
  "images",
  "projects",
  "lightshows",
  "snapshots",
);

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

export { shorts, shows } from "@/data/shows";

const SPELLING = { strucutre: "structure", iso: "ISO", isoknock: "ISOKNOCK" };

function describeSnapshot(fileName) {
  const words = fileName
    .replace(/\.[^.]+$/, "")
    .split("-")
    .slice(1)
    .map((word) => SPELLING[word] ?? word);
  const [set, ...rest] = words;
  return [set, rest.join(" ")].filter(Boolean).join(" / ").toUpperCase();
}

// The render the monitor opens on, by file name without its extension.
const FIRST = "3-isoknock-pink";

const fileNames = fs
  .readdirSync(SNAPSHOT_DIRECTORY)
  .filter((fileName) => IMAGE_EXTENSIONS.has(path.extname(fileName).toLowerCase()))
  .sort();
const start = Math.max(
  0,
  fileNames.findIndex((fileName) => path.parse(fileName).name === FIRST),
);

export const snapshots = [...fileNames.slice(start), ...fileNames.slice(0, start)].map(
  (fileName) => ({
    src: `/images/projects/lightshows/snapshots/${encodeURIComponent(fileName)}`,
    name: describeSnapshot(fileName),
    plot: /plot/i.test(fileName),
  }),
);
