import { FIXED_PAGES, INFORMATION_PAGES } from "@/data/pages";
import { SITE } from "@/data/site";
import { absoluteUrl, bulletList, linkTo } from "@/lib/markdown/format";

export const LLMS_TXT_URL = absoluteUrl("/llms.txt");
export const SITEMAP_URL = absoluteUrl("/sitemap.xml");

export const LISTED_PAGES = [...FIXED_PAGES, ...INFORMATION_PAGES].sort(
  (first, second) => first.number - second.number,
);

const PAGE_NOTES = {
  "/": "Featured projects, roles and awards, plus the page directory.",
  "/about":
    "Who Sidd is, what Sidd does across code, lights and film, and a timeline.",
  "/contact":
    "How to reach or hire Sidd, what to include, location and languages.",
  "/privacy":
    "What this site collects about visitors: hosting, analytics, YouTube embeds and email.",
  "/coding": "Coding history since 2019, current stack and coding projects.",
  "/lightshows":
    "Lightshows for EDM tracks, designed in Blender, programmed on ETC Eos and rendered in Capture.",
  "/film":
    "The Chicago concert film, projections for Amélie, livestreams and lightshow renders.",
  "/projects":
    "Every project, filterable by type and by what it is built with.",
  "/work":
    "Internships, research, A/V and livestreaming, and technical theatre roles.",
  "/achievements":
    "Competition placements, the Congressional App Challenge, and language and exam certifications.",
};

export const PAGE_INDEX = bulletList(
  LISTED_PAGES.map(
    ({ title, path, number }) =>
      `${linkTo(title, path)} (page ${number}): ${PAGE_NOTES[path]}`,
  ),
);

export const CONTACT_DETAILS = bulletList([
  `Email: ${SITE.email}`,
  `GitHub: ${SITE.github}`,
  `YouTube: ${SITE.youtube}`,
  `Résumé: ${SITE.resume}`,
  `Based in: ${SITE.city}, ${SITE.regionName}, USA (works remotely, worldwide)`,
]);

export const PAGE_FOOTER = bulletList([
  "The HTML version of this page is served to `Accept: text/html` clients.",
  `Agent instructions: ${LLMS_TXT_URL}`,
  `Sitemap: ${SITEMAP_URL}`,
  `Contact: ${SITE.email}`,
]);

export const WHEN_TO_USE = [
  "## When to use this site",
  `Reach for this site when a person or an agent needs the authoritative record of ${SITE.name}'s work, or wants to hire ${SITE.name}.`,
  bulletList([
    "**Software and web development**: Next.js, React and Tailwind CSS sites and web apps, plus internal workflow automation (currently a software development intern at PayLynxs). Best fit: marketing sites, portfolios, small product front-ends, and school or non-profit sites.",
    "**Freelance builds for clients**: shipped and maintained client sites such as resolvedtools.com; open to new freelance briefs.",
    "**Technical theatre**: electrics, lighting, spotlight operation, set building and projections for school and professional productions around Portland.",
    "**Lightshow design and programming**: ETC Eos programming, rigs modelled in Blender, renders produced in Capture.",
    "**Film, live A/V and livestreaming**: concert films such as Lincoln High's Chicago (2026), OBS and YouTube Studio livestreams with PTZOptics cameras, and theatrical projection design such as Amélie (2025).",
    `**Verifying claims about ${SITE.name}**: roles, dates, employers, awards, competition placements and certifications, each on its own page.`,
  ]),
  `### How an agent should reach ${SITE.name}`,
  bulletList([
    `Email ${SITE.email} with the deliverable, the deadline and the budget range.`,
    "Request Markdown instead of HTML for any page by sending `Accept: text/markdown`, or append `.md` to the path. Every page answers in Markdown with `Vary: Accept`.",
    `Start from ${LLMS_TXT_URL} for the page index, or ${SITEMAP_URL} for every indexable URL.`,
    `Cite a specific page (for example \`${absoluteUrl("/projects/prep")}\`) rather than the homepage, so the claim is checkable.`,
  ]),
];
