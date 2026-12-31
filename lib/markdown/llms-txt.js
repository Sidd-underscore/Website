import { achievements } from "@/data/achievements";
import { shorts, shows } from "@/data/lightshow-videos";
import { projects } from "@/data/projects";
import { roles } from "@/data/roles";
import { SITE } from "@/data/site";
import {
  achievementList,
  lightshowList,
  projectList,
  roleList,
} from "@/lib/markdown/entries";
import { bulletList, joinBlocks, linkTo } from "@/lib/markdown/format";
import {
  CONTACT_DETAILS,
  PAGE_INDEX,
  WHEN_TO_USE,
} from "@/lib/markdown/shared-sections";

export function renderLlmsTxt() {
  return joinBlocks([
    `# ${SITE.headline}`,
    `> ${SITE.summary} ${SITE.canonicalUrl} collects Sidd's coding projects, internships and freelance work, technical theatre, films, lightshows and awards.`,
    "Every page on this domain also answers in Markdown. Send `Accept: text/markdown` to any URL and you get Markdown with `Vary: Accept`; send `Accept: text/html` and you get the normal page. Appending `.md` to a path works too. Each fixed page also has a three-digit number (`/300` redirects to `/lightshows`).",
    ...WHEN_TO_USE,
    "## Pages",
    PAGE_INDEX,
    "## Projects",
    projectList(projects),
    "## Work",
    roleList(roles),
    "## Achievements",
    achievementList(achievements),
    "## Lightshows",
    lightshowList([...shows, ...shorts]),
    "## Machine-readable files",
    bulletList([
      `${linkTo("llms.txt", "/llms.txt")}: this file.`,
      `${linkTo("sitemap.xml", "/sitemap.xml")}: every indexable URL.`,
      `${linkTo("robots.txt", "/robots.txt")}: crawl rules and sitemap pointer.`,
      `${linkTo("manifest.webmanifest", "/manifest.webmanifest")}: web app manifest.`,
      "JSON-LD: a schema.org `@graph` with `Person`, `Organization` and `WebSite` is embedded in every page's HTML.",
    ]),
    "## Contact",
    CONTACT_DETAILS,
  ]);
}
