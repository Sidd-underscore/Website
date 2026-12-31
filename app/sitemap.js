import { FIXED_PAGES, INFORMATION_PAGES } from "@/data/pages";
import { SITE } from "@/data/site";
import { projectPages, workPages } from "@/lib/pages";

const SECTION_HINTS = { changeFrequency: "monthly", priority: 0.5 };
const ENTRY_HINTS = { changeFrequency: "yearly", priority: 0.4 };

const HINTS_BY_PATH = {
  "/": { changeFrequency: "weekly", priority: 1 },
  "/about": { changeFrequency: "monthly", priority: 0.8 },
  "/contact": { changeFrequency: "yearly", priority: 0.5 },
  "/privacy": { changeFrequency: "yearly", priority: 0.3 },
};

export default function sitemap() {
  const lastModified = new Date();

  function sitemapEntry(path, defaultHints) {
    return {
      url: path === "/" ? SITE.canonicalUrl : SITE.canonicalUrl + path,
      lastModified,
      ...(HINTS_BY_PATH[path] ?? defaultHints),
    };
  }

  const sections = [...FIXED_PAGES, ...INFORMATION_PAGES];
  const entries = [...projectPages, ...workPages];
  return [
    ...sections.map(({ path }) => sitemapEntry(path, SECTION_HINTS)),
    ...entries.map(({ path }) => sitemapEntry(path, ENTRY_HINTS)),
  ];
}
