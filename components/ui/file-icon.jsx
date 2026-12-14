import { Sprite } from "@/components/ui/sprite";

/*
  Big Windows 98 file icons, drawn on a 16-pixel grid in the site's colours
  and the window greys: a folder (in any spot colour), a page, a briefcase
  for a job, a trophy for an award, a camera and a stage light. They live on
  the icon sheet (/icons.svg, the Figma "Icons" frame), row 5.
*/

const FOLDERS = ["red", "green", "yellow", "blue", "magenta", "cyan"];
const KINDS = ["page", "briefcase", "trophy", "camera", "light"];

/**
 * One file icon, `size` times its 16 pixels (in CSS pixels), so it stays
 * crisp. `color` picks the folder: red, green, yellow, blue, magenta or cyan.
 */
export function FileIcon({ kind, color = "yellow", size = 1, className }) {
  const name =
    kind === "folder"
      ? `folder-${FOLDERS.includes(color) ? color : "yellow"}`
      : `file-${KINDS.includes(kind) ? kind : "page"}`;
  const side = `${16 * size}px`;
  return <Sprite name={name} width={side} height={side} className={className} />;
}
