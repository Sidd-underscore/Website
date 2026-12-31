import { FIXED_PAGES, INFO_PAGES } from "@/data/pages";
import { SITE } from "@/data/site.mjs";
import { projectPages, workPages } from "@/lib/pages";

const SECTION = { changeFrequency: "monthly", priority: 0.5 };
const ENTRY = { changeFrequency: "yearly", priority: 0.4 };

const EXCEPTIONS = {
  "/": { changeFrequency: "weekly", priority: 1 },
  "/about": { changeFrequency: "monthly", priority: 0.8 },
  "/contact": { changeFrequency: "yearly", priority: 0.5 },
  "/privacy": { changeFrequency: "yearly", priority: 0.3 },
};

export default function sitemap() {
  const lastModified = new Date();
  const describe = (pages, hints) =>
    pages.map(({ path }) => ({
      url: path === "/" ? SITE.url : SITE.url + path,
      lastModified,
      ...(EXCEPTIONS[path] ?? hints),
    }));

  return [
    ...describe([...FIXED_PAGES, ...INFO_PAGES], SECTION),
    ...describe([...projectPages, ...workPages], ENTRY),
  ];
}
