import { achievements } from "@/data/achievements";
import { CONTACT, PRIVACY } from "@/data/information-pages";
import { shorts, shows } from "@/data/lightshow-videos";
import { projects } from "@/data/projects";
import { roles } from "@/data/roles";
import { SITE } from "@/data/site";
import {
  achievementList,
  achievementTitle,
  lightshowList,
  projectList,
  roleDetails,
  roleList,
} from "@/lib/markdown/entries";
import {
  absoluteUrl,
  bulletList,
  cleanLine,
  joinBlocks,
  linkTo,
} from "@/lib/markdown/format";
import { normalizePath } from "@/lib/markdown/request";
import {
  CONTACT_DETAILS,
  LISTED_PAGES,
  LLMS_TXT_URL,
  PAGE_FOOTER,
  PAGE_INDEX,
  SITEMAP_URL,
  WHEN_TO_USE,
} from "@/lib/markdown/shared-sections";
import { projectPath, workPath } from "@/lib/pages";

function ofType(entries, ...types) {
  return entries.filter((entry) =>
    entry.types.some((type) => types.includes(type)),
  );
}

function ofCategory(category) {
  return achievements.filter((entry) => entry.category === category);
}

function homePage() {
  return [
    `# ${SITE.headline}`,
    SITE.summary,
    `> ${SITE.description}`,
    "## Projects",
    projectList(projects),
    "## Work",
    roleList(roles),
    "## Achievements",
    achievementList(achievements),
    "## Pages on this site",
    PAGE_INDEX,
    ...WHEN_TO_USE,
    "## Contact",
    CONTACT_DETAILS,
  ];
}

function aboutPage() {
  return [
    `# About ${SITE.name}`,
    SITE.summary,
    `${SITE.name} started coding in 2019, learning JavaScript to build Discord bots, then moved into web development and UI design with React, Next.js, Tailwind CSS and Figma. Today ${SITE.name} is a software development intern at PayLynxs and builds projects for freelance clients, school and fun.`,
    `Since 2023 ${SITE.name} has also worked in technical theatre (electrics, spotlights, set building and projections at Lincoln High School and Broadway Rose Theatre), programs lightshows, films live productions, and runs A/V and livestreams for The Madeleine Parish.`,
    "## Code",
    projectList(ofType(projects, "coding")),
    "## Lights",
    projectList(ofType(projects, "lighting")),
    "## Film",
    projectList(ofType(projects, "film", "technical theatre")),
    "## Work history",
    roleList(roles),
    "## Awards",
    achievementList(ofCategory("award")),
    "## Contact",
    CONTACT_DETAILS,
  ];
}

function codingPage() {
  return [
    "# Code",
    `${SITE.name} has been coding since 2019: JavaScript and Discord bots first, then web development and UI design, and now Next.js apps, freelance client sites, and workflow automation as a software development intern at PayLynxs.`,
    "## Current stack",
    bulletList([
      "Languages: JavaScript, Python",
      "Frameworks: React, Next.js",
      "Styling: Tailwind CSS",
      "Design: Figma",
      "Deployment: Vercel",
    ]),
    "## Coding projects",
    projectList(ofType(projects, "coding")),
    "## Coding roles",
    roleList(ofType(roles, "coding")),
    "## Coding competitions",
    achievementList(ofType(ofCategory("award"), "coding")),
  ];
}

function lightshowsPage() {
  const lightingProjects = ofType(projects, "lighting").filter(
    (project) => project.id !== "lightshows",
  );
  const lightingProjectBlocks =
    lightingProjects.length > 0
      ? ["## Lighting projects", projectList(lightingProjects)]
      : [];

  return [
    "# Lights",
    `${SITE.name} designs and programs lightshows for EDM tracks, then renders them to video. Rigs are modelled in Blender, placed in Capture, and programmed in ETC Eos; the DMX output travels over sACN into Capture, which renders the show to video.`,
    "## Shows",
    lightshowList([...shows, ...shorts]),
    `More renders are on YouTube: ${SITE.youtube}`,
    ...lightingProjectBlocks,
    "## Lighting in the theatre",
    roleList(ofType(roles, "lighting")),
  ];
}

function filmPage() {
  return [
    "# Film",
    `${SITE.name}'s film and video work: concert films of live theatre, projection design, livestreams, and lightshow renders.`,
    "## Films and video projects",
    projectList(ofType(projects, "film", "video", "technical theatre")),
    "## Livestreaming and A/V",
    roleList(ofType(roles, "livestreaming", "a/v")),
  ];
}

function informationPage(content, afterIntro) {
  return [
    `# ${content.title}`,
    content.intro,
    afterIntro,
    ...content.sections.flatMap(({ title, paragraphs }) => [
      `## ${title}`,
      ...paragraphs,
    ]),
  ];
}

function contactPage() {
  return informationPage(CONTACT, CONTACT_DETAILS);
}

function privacyPage() {
  return informationPage(PRIVACY, `Last updated ${PRIVACY.updated}`);
}

function projectsPage() {
  return [
    "# Projects",
    `Everything ${SITE.name} has built, designed, lit or filmed. The HTML page lets you filter by type and by technology.`,
    projectList(projects),
  ];
}

function workPage() {
  return [
    "# Work",
    `Internships, research, A/V and technical theatre roles held by ${SITE.name}.`,
    ...roles.flatMap((role) => [
      `## ${linkTo(role.name, workPath(role))}`,
      `${role.location} · ${role.dates}`,
      roleDetails(role),
    ]),
  ];
}

function achievementBlocks(achievement) {
  const { date, ranking, descriptions, scores } = achievement;
  const blocks = [
    `### ${achievementTitle(achievement)} (${date})`,
    ranking ? `**${ranking}**` : null,
    bulletList(descriptions.map(cleanLine)),
  ];
  if (!scores) return blocks;

  const results = scores.map(
    (result) => `${result.name}: ${result.score} (${result.date})`,
  );
  return [...blocks, "**Scores**", bulletList(results)];
}

function achievementsPage() {
  return [
    "# Achievements",
    `${SITE.name}'s competition placements, awards, and language and exam certifications.`,
    "## Awards and competitions",
    ...ofCategory("award").flatMap(achievementBlocks),
    "## Certifications and exam scores",
    ...ofCategory("certification").flatMap(achievementBlocks),
  ];
}

function projectPage(project) {
  const { name, description, url, types, technologies } = project;
  return [
    `# ${name}`,
    cleanLine(description),
    "## Details",
    bulletList([
      `Page: ${absoluteUrl(projectPath(project))}`,
      url ? `Live project: ${url}` : null,
      `Type: ${types.join(", ")}`,
      technologies.length > 0 ? `Built with: ${technologies.join(", ")}` : null,
      `By: ${SITE.name} (${SITE.canonicalUrl})`,
    ]),
    "The full write-up, with screenshots, lives on the HTML page above.",
  ];
}

function rolePage(role) {
  return [
    `# ${role.name}`,
    `${role.location} · ${role.dates}`,
    "## What the role involved",
    roleDetails(role),
    "## Details",
    bulletList([
      `Page: ${absoluteUrl(workPath(role))}`,
      `Type: ${role.types.join(", ")}`,
      `Held by: ${SITE.name} (${SITE.canonicalUrl})`,
    ]),
  ];
}

function notFoundPage(path) {
  return [
    "# 404: Page not found",
    `There is no page at \`${path}\` on ${SITE.canonicalUrl}. The URL may be mistyped, or the page may have been renamed or removed.`,
    "## Where to go instead",
    bulletList([
      `Agent instructions and page index: ${LLMS_TXT_URL}`,
      `Sitemap of every indexable URL: ${SITEMAP_URL}`,
      `Homepage: ${SITE.canonicalUrl}`,
    ]),
    "## Pages that do exist",
    PAGE_INDEX,
    "## Still stuck?",
    `Email ${SITE.email} with the URL you expected to work.`,
  ];
}

const PAGES_BY_PATH = {
  "/": homePage,
  "/about": aboutPage,
  "/contact": contactPage,
  "/privacy": privacyPage,
  "/coding": codingPage,
  "/lightshows": lightshowsPage,
  "/film": filmPage,
  "/projects": projectsPage,
  "/work": workPage,
  "/achievements": achievementsPage,
};

function findPage(path) {
  const fixedPage = PAGES_BY_PATH[path];
  if (fixedPage) return fixedPage();

  const project = projects.find((entry) => projectPath(entry) === path);
  if (project) return projectPage(project);

  const role = roles.find((entry) => workPath(entry) === path);
  return role ? rolePage(role) : null;
}

function followPageNumber(path) {
  const numbered = LISTED_PAGES.find((page) => path === `/${page.number}`);
  return numbered?.path ?? path;
}

export function renderMarkdown(requestedPath) {
  const path = followPageNumber(normalizePath(requestedPath));
  const page = findPage(path);

  if (!page) return { status: 404, body: joinBlocks(notFoundPage(path)) };
  return { status: 200, body: joinBlocks([...page, "---", PAGE_FOOTER]) };
}
