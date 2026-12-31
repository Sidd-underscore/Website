import { Sprite } from "@/components/ui/sprite";

export function FileIcon({ kind, color, size = 1 }) {
  const name = kind === "folder" ? `folder-${color}` : `file-${kind}`;
  const side = `${16 * size}px`;
  return <Sprite name={name} width={side} height={side} />;
}
