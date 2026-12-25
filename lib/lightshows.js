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

// The render a rig opens on, by file name without its extension. A rig with
// none here opens on its first file.
const COVERS = new Set(["6-stadium-green", "3-isoknock-pink", "2-pulpo-rainbow"]);

const snapshots = fs
  .readdirSync(SNAPSHOT_DIRECTORY)
  .filter((fileName) => IMAGE_EXTENSIONS.has(path.extname(fileName).toLowerCase()))
  .sort()
  .map((fileName) => ({
    src: `/images/projects/lightshows/snapshots/${encodeURIComponent(fileName)}`,
    name: describeSnapshot(fileName),
    plot: /plot/i.test(fileName),
    rig: Number.parseInt(fileName, 10),
    cover: COVERS.has(path.parse(fileName).name),
  }))
  // Each rig's cover, then its other renders, then its plots.
  .sort((a, b) => b.cover - a.cover || a.plot - b.plot);

// Files are named "<rig number>-<rig>-<look>". One group per rig, newest first.
export const rigs = [...new Set(snapshots.map((snapshot) => snapshot.rig))]
  .sort((a, b) => b - a)
  .map((id) => {
    const own = snapshots.filter((snapshot) => snapshot.rig === id);
    return { id, name: own[0].name.split(" / ")[0], snapshots: own };
  });
