export const MARKDOWN_HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  "Content-Disposition": "inline",
  "Cache-Control": "public, max-age=0, must-revalidate",
};

const MARKDOWN_TYPES = ["text/markdown", "text/x-markdown"];
const HTML_TYPES = ["text/html", "application/xhtml+xml"];

function readQuality(parameters) {
  let quality = 1;
  for (const parameter of parameters) {
    const [name, value] = parameter.split("=");
    if (name.trim().toLowerCase() !== "q") continue;
    const parsed = Number.parseFloat(value);
    if (Number.isFinite(parsed)) quality = Math.min(Math.max(parsed, 0), 1);
  }
  return quality;
}

function bestQuality(acceptHeader, types) {
  const qualities = acceptHeader.split(",").map((part) => {
    const [type, ...parameters] = part.split(";");
    const matches = types.includes(type.trim().toLowerCase());
    return matches ? readQuality(parameters) : 0;
  });
  return Math.max(...qualities);
}

function prefersMarkdown(acceptHeader) {
  if (!acceptHeader) return false;
  const markdown = bestQuality(acceptHeader, MARKDOWN_TYPES);
  const html = bestQuality(acceptHeader, HTML_TYPES);
  return markdown > 0 && markdown >= html;
}

function isFileRequest(pathname) {
  return /\.[a-z0-9]+$/i.test(pathname);
}

export function normalizePath(path) {
  const page = path.replace(/\/+$/, "").replace(/\.md$/, "");
  return page.replace(/\/+$/, "") || "/";
}

export function resolveMarkdownRequest(pathname, acceptHeader) {
  const asksByPath = pathname.endsWith(".md");
  const asksByHeader =
    !isFileRequest(pathname) && prefersMarkdown(acceptHeader);
  return {
    wantsMarkdown: asksByPath || asksByHeader,
    path: normalizePath(pathname),
  };
}
