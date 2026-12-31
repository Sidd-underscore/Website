import { SITE } from "@/data/site";
import { normalizePath } from "@/lib/markdown/request";

export function absoluteUrl(path) {
  if (/^https?:\/\//.test(path)) return path;
  return path === "/"
    ? SITE.canonicalUrl
    : SITE.canonicalUrl + normalizePath(path);
}

export function joinBlocks(blocks) {
  const written = blocks.filter((block) => block?.trim());
  return `${written.join("\n\n").trim()}\n`;
}

export function bulletList(items, indent = "") {
  return items
    .filter(Boolean)
    .map((item) => `${indent}- ${item}`)
    .join("\n");
}

export function linkTo(label, path) {
  return `[${label}](${absoluteUrl(path)})`;
}

function plainText(node) {
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (node?.props) return plainText(node.props.children);
  return ["string", "number"].includes(typeof node) ? String(node) : "";
}

export function cleanLine(node) {
  return plainText(node)
    .replace(/\s+/g, " ")
    .replace(/\s*Learn more\.?$/i, "")
    .trim();
}
