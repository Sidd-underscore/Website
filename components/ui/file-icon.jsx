import { Sprite } from "@/components/ui/sprite";

const FOLDERS = ["red", "green", "yellow", "blue", "magenta", "cyan"];
const KINDS = ["page", "briefcase", "trophy", "camera", "light"];

export function FileIcon({ kind, color = "yellow", size = 1, className }) {
  const name =
    kind === "folder"
      ? `folder-${FOLDERS.includes(color) ? color : "yellow"}`
      : `file-${KINDS.includes(kind) ? kind : "page"}`;
  const side = `${16 * size}px`;
  return <Sprite name={name} width={side} height={side} className={className} />;
}
