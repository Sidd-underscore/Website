/**
 * Dependency-free helpers that power the machine-readable surfaces of the site
 * (Markdown content negotiation, llms.txt, JSON-LD, Markdown 404s).
 *
 * It imports data strictly from data/site.mjs to keep information consistent
 */

import { SITE } from "../data/site.mjs";

export { SITE };

const AGENT_FILES = {
  llms: "/llms.txt",
  sitemap: "/sitemap.xml",
  robots: "/robots.txt",
};

export const MARKDOWN_MEDIA_TYPE = "text/markdown; charset=utf-8";

const MARKDOWN_TYPES = new Set(["text/markdown", "text/x-markdown"]);

/**
 * Parses an HTTP `Accept` header into `{ type, q }` entries. Unparseable
 * q-values fall back to 1, as RFC 9110 requires.
 */
function parseAccept(header) {
  if (!header) return [];

  return header
    .split(",")
    .map((part) => {
      const [rawType, ...params] = part.split(";");
      const type = rawType.trim().toLowerCase();
      if (!type) return null;

      let q = 1;
      for (const param of params) {
        const [key, value] = param.split("=");
        if (key?.trim().toLowerCase() !== "q") continue;
        const parsed = Number.parseFloat(value);
        if (Number.isFinite(parsed)) q = Math.min(Math.max(parsed, 0), 1);
      }

      return { type, q };
    })
    .filter(Boolean);
}

/**
 * True when the client asked for Markdown *and* ranked it at least as highly as
 * HTML. A plain `*\/*`, or a browser's `text/html,...`, stays on HTML.
 */
function prefersMarkdown(header) {
  const entries = parseAccept(header);
  if (entries.length === 0) return false;

  let markdownQ = 0;
  let htmlQ = 0;

  for (const { type, q } of entries) {
    if (MARKDOWN_TYPES.has(type)) markdownQ = Math.max(markdownQ, q);
    else if (type === "text/html" || type === "application/xhtml+xml")
      htmlQ = Math.max(htmlQ, q);
  }

  if (markdownQ === 0) return false;
  return markdownQ >= htmlQ;
}

/** `/sitemap.xml`, `/llms.txt`, `/images/x.png`: served as-is, never rewritten. */
function isFileRequest(pathname) {
  return /\.[a-z0-9]+$/i.test(pathname) && !pathname.endsWith(".md");
}

/**
 * The content-negotiation decision for one request, kept here so it can be
 * tested without the Edge runtime. `proxy.js` is a thin shell over it.
 */
export function resolveMarkdownRequest(pathname, acceptHeader) {
  if (pathname.endsWith(".md")) {
    return { markdown: true, path: normalizePath(pathname) };
  }

  if (!isFileRequest(pathname) && prefersMarkdown(acceptHeader)) {
    return { markdown: true, path: normalizePath(pathname) };
  }

  return { markdown: false, path: normalizePath(pathname) };
}

/** Normalises a request path so `/about`, `/about/` and `/about.md` agree. */
function normalizePath(path) {
  if (!path) return "/";
  let normalized = path.split("?")[0].split("#")[0];
  if (!normalized.startsWith("/")) normalized = "/" + normalized;
  if (normalized.length > 1) normalized = normalized.replace(/\/+$/, "");
  if (normalized.endsWith(".md")) normalized = normalized.slice(0, -3);
  if (normalized.length > 1) normalized = normalized.replace(/\/+$/, "");
  return normalized || "/";
}

function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return SITE.url + (path === "/" ? "" : normalizePath(path));
}

/* -------------------------------------------------------------------------- */
/* Who and what                                                               */
/* -------------------------------------------------------------------------- */

const ROLES = "developer, filmmaker and theatrical lighting technician";

/** `SITE.description` speaks in the first person; agents get the third. */
const SUMMARY = `${SITE.name} is a ${ROLES} in ${SITE.city}, ${SITE.regionName}.`;

const HEADLINE = `${SITE.name}: ${ROLES}`;

const LOCATION = `${SITE.city}, ${SITE.regionName}, USA`;

/**
 * The fixed pages, mirroring `FIXED_PAGES` in data/pages.js. Each one also
 * answers at its three-digit number: `/300` redirects to `/lightshows`.
 */
const STATIC_PAGES = [
  {
    number: 100,
    path: "/",
    label: "Index",
    note: "Featured projects, roles and awards, plus the page directory.",
  },
  {
    number: 101,
    path: "/about",
    label: "About Sidd",
    note: "Who Sidd is, what Sidd does across code, lights and film, and a timeline.",
  },
  {
    number: 200,
    path: "/coding",
    label: "Code",
    note: "Coding history since 2019, current stack and coding projects.",
  },
  {
    number: 300,
    path: "/lightshows",
    label: "Lights",
    note: "Lightshows for EDM tracks, designed in Blender, programmed on ETC Eos and rendered in Capture.",
  },
  {
    number: 400,
    path: "/film",
    label: "Film",
    note: "The Chicago concert film, projections for Amélie, livestreams and lightshow renders.",
  },
  {
    number: 500,
    path: "/projects",
    label: "Projects",
    note: "Every project, filterable by type and by what it is built with.",
  },
  {
    number: 600,
    path: "/work",
    label: "Work",
    note: "Internships, research, A/V and livestreaming, and technical theatre roles.",
  },
  {
    number: 700,
    path: "/achievements",
    label: "Achievements",
    note: "Competition placements, the Congressional App Challenge, and language and exam certifications.",
  },
];

const CODING_STACK = [
  "Languages: JavaScript, Python",
  "Frameworks: React, Next.js",
  "Styling: Tailwind CSS",
  "Design: Figma",
  "Deployment: Vercel",
];

const LIGHTING_PIPELINE =
  "Rigs are modelled in Blender, placed in Capture, and programmed in ETC Eos; the DMX output travels over sACN into Capture, which renders the show to video.";

/* -------------------------------------------------------------------------- */
/* JSON-LD                                                                    */
/* -------------------------------------------------------------------------- */

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: SITE.city,
  addressRegion: SITE.region,
  addressCountry: SITE.country,
};

const SAME_AS = [SITE.github, SITE.youtube];

export function buildJsonLd() {
  const personId = SITE.url + "/#person";
  const organizationId = SITE.url + "/#organization";
  const websiteId = SITE.url + "/#website";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: SITE.name,
        url: SITE.url,
        email: "mailto:" + SITE.email,
        description: SUMMARY,
        image: SITE.url + "/images/sidd-icon.svg",
        jobTitle: [
          "Software Developer",
          "Filmmaker",
          "Theatrical Lighting Technician",
        ],
        knowsAbout: [
          "Software development",
          "Web development",
          "Workflow automation",
          "Next.js",
          "React",
          "Tailwind CSS",
          "Cybersecurity",
          "Technical theatre",
          "Lighting design",
          "ETC Eos",
          "Projection design",
          "Filmmaking",
          "Livestreaming",
        ],
        address: POSTAL_ADDRESS,
        sameAs: SAME_AS,
        worksFor: { "@id": organizationId },
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE.name,
        alternateName: "sidd.studio",
        url: SITE.url,
        description: SUMMARY,
        email: "mailto:" + SITE.email,
        logo: SITE.url + "/images/sidd-icon.svg",
        image: SITE.url + "/opengraph-image.png",
        founder: { "@id": personId },
        foundingLocation: POSTAL_ADDRESS,
        address: POSTAL_ADDRESS,
        areaServed: "Worldwide",
        sameAs: SAME_AS,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: SITE.email,
            url: SITE.url,
            availableLanguage: ["English", "French"],
            areaServed: "Worldwide",
          },
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: SITE.email,
            url: SITE.url,
            availableLanguage: ["English", "French"],
            areaServed: "Worldwide",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE.name,
        alternateName: HEADLINE,
        url: SITE.url,
        description: SUMMARY,
        inLanguage: "en",
        publisher: { "@id": organizationId },
        author: { "@id": personId },
      },
    ],
  };
}

/* -------------------------------------------------------------------------- */
/* Markdown primitives                                                        */
/* -------------------------------------------------------------------------- */

function joinBlocks(blocks) {
  return (
    blocks
      .filter((block) => typeof block === "string" && block.trim().length > 0)
      .join("\n\n")
      .trim() + "\n"
  );
}

function bulletList(items, indent = "") {
  return items
    .filter(Boolean)
    .map((item) => indent + "- " + item)
    .join("\n");
}

function linkTo(label, path) {
  return "[" + label + "](" + absoluteUrl(path) + ")";
}

function youtubeUrl(id) {
  return "https://www.youtube.com/watch?v=" + id;
}

/**
 * Plain text out of a string, a number, an array or a React element, for the
 * few data fields that carry inline JSX (a role's detail with a link in it).
 */
function plainText(node) {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (typeof node === "object" && node.props) {
    return plainText(node.props.children);
  }
  return "";
}

function cleanLine(node) {
  return plainText(node)
    .replace(/\s+/g, " ")
    .replace(/\s*Learn more\.?$/i, "")
    .trim();
}

function footerBlock() {
  return bulletList([
    "The HTML version of this page is served to `Accept: text/html` clients.",
    "Agent instructions: " + absoluteUrl(AGENT_FILES.llms),
    "Sitemap: " + absoluteUrl(AGENT_FILES.sitemap),
    "Contact: " + SITE.email,
  ]);
}

function contactBlock() {
  return bulletList([
    "Email: " + SITE.email,
    "GitHub: " + SITE.github,
    "YouTube: " + SITE.youtube,
    SITE.resume ? "Résumé: " + SITE.resume : null,
    "Based in: " + LOCATION + " (works remotely, worldwide)",
  ]);
}

function pageIndexBlock() {
  return bulletList(
    STATIC_PAGES.map(
      (page) =>
        linkTo(page.label, page.path) +
        " (page " +
        page.number +
        "): " +
        page.note,
    ),
  );
}

/* -------------------------------------------------------------------------- */
/* Entry lines                                                                */
/* -------------------------------------------------------------------------- */

function projectPath(project) {
  return project.projectPath || "/projects/" + project.id;
}

function projectLine(project) {
  const technologies = project.technologies?.length
    ? " _(" + project.technologies.join(", ") + ")_"
    : "";
  return (
    "**" +
    linkTo(project.name, projectPath(project)) +
    "**: " +
    cleanLine(project.description) +
    technologies
  );
}

function workLine(workItem) {
  return (
    "**" +
    linkTo(workItem.name, "/work/" + workItem.id) +
    "**, " +
    workItem.location +
    " (" +
    workItem.dates +
    ")"
  );
}

/**
 * A role's details as Markdown lines. A detail is either a plain line or a
 * group (`{ title, items }`), which becomes a nested list.
 */
function workDetailsBlock(details = []) {
  const lines = [];
  for (const detail of details) {
    if (detail && typeof detail === "object" && "items" in detail) {
      lines.push("- **" + cleanLine(detail.title) + "**");
      const items = (detail.items ?? []).map(cleanLine).filter(Boolean);
      if (items.length) lines.push(bulletList(items, "  "));
    } else {
      const line = cleanLine(detail);
      if (line) lines.push("- " + line);
    }
  }
  return lines.join("\n");
}

function scoresText(scores = []) {
  if (!scores.length) return "";
  return (
    " Scores: " +
    scores
      .map(
        (part) =>
          part.name +
          (part.score ? " " + part.score : "") +
          (part.date ? " (" + part.date + ")" : ""),
      )
      .join(", ") +
    "."
  );
}

function achievementLine(achievement) {
  const name = achievement.link
    ? linkTo(achievement.name, achievement.link)
    : achievement.name;
  const ranking = achievement.ranking ? achievement.ranking + ". " : "";
  let description = cleanLine(achievement.descriptions?.[0] ?? "");
  if (description && !/[.!?]$/.test(description)) description += ".";
  return (
    "**" +
    name +
    "** (" +
    achievement.date +
    "): " +
    ranking +
    description +
    scoresText(achievement.scores)
  );
}

function lightshowLine(show) {
  return "**" + show.title + "**: " + youtubeUrl(show.id);
}

const hasType = (...types) => (entry) =>
  types.some((type) => entry.type?.includes(type));

/* -------------------------------------------------------------------------- */
/* When to use this site                                                      */
/* -------------------------------------------------------------------------- */

/** The "when to use this" guidance, for llms.txt and the homepage. */
const WHEN_TO_USE = {
  intro: `Reach for this site when a person or an agent needs the authoritative record of ${SITE.name}'s work, or wants to hire ${SITE.name}.`,
  useCases: [
    "**Software and web development**: Next.js, React and Tailwind CSS sites and web apps, plus internal workflow automation (currently a software development intern at PayLynxs). Best fit: marketing sites, portfolios, small product front-ends, and school or non-profit sites.",
    "**Freelance builds for clients**: shipped and maintained client sites such as resolvedtools.com; open to new freelance briefs.",
    "**Technical theatre**: electrics, lighting, spotlight operation, set building and projections for school and professional productions around Portland.",
    "**Lightshow design and programming**: ETC Eos programming, rigs modelled in Blender, renders produced in Capture.",
    "**Film, live A/V and livestreaming**: concert films such as Lincoln High's Chicago (2026), OBS and YouTube Studio livestreams with PTZOptics cameras, and theatrical projection design such as Amélie (2025).",
    `**Verifying claims about ${SITE.name}**: roles, dates, employers, awards, competition placements and certifications, each on its own page.`,
  ],
  howToCall: [
    `Email ${SITE.email} with the deliverable, the deadline and the budget range.`,
    "Request Markdown instead of HTML for any page by sending `Accept: text/markdown`, or append `.md` to the path. Every page answers in Markdown with `Vary: Accept`.",
    `Start from ${absoluteUrl(AGENT_FILES.llms)} for the page index, or ${absoluteUrl(AGENT_FILES.sitemap)} for every indexable URL.`,
    `Cite a specific page (for example \`${absoluteUrl("/projects/prep")}\`) rather than the homepage, so the claim is checkable.`,
  ],
};

function whenToUseSection(level = "##") {
  return joinBlocks([
    level + " When to use this site",
    WHEN_TO_USE.intro,
    bulletList(WHEN_TO_USE.useCases),
    level + "# How an agent should reach " + SITE.name,
    bulletList(WHEN_TO_USE.howToCall),
  ]).trimEnd();
}

/* -------------------------------------------------------------------------- */
/* Pages                                                                      */
/* -------------------------------------------------------------------------- */

function homeMarkdown({ projects, work, achievements }) {
  return joinBlocks([
    "# " + HEADLINE,
    SUMMARY,
    "> " + SITE.description,
    "## Projects",
    bulletList(projects.map(projectLine)),
    "## Work",
    bulletList(work.map(workLine)),
    "## Achievements",
    bulletList(achievements.map(achievementLine)),
    "## Pages on this site",
    pageIndexBlock(),
    whenToUseSection(),
    "## Contact",
    contactBlock(),
    "---",
    footerBlock(),
  ]);
}

function aboutMarkdown({ projects, work, achievements }) {
  const awards = achievements.filter((entry) => entry.category === "award");

  return joinBlocks([
    "# About " + SITE.name,
    SUMMARY,
    `${SITE.name} started coding in 2019, learning JavaScript to build Discord bots, then moved into web development and UI design with React, Next.js, Tailwind CSS and Figma. Today ${SITE.name} is a software development intern at PayLynxs and builds projects for freelance clients, school and fun.`,
    `Since 2023 ${SITE.name} has also worked in technical theatre (electrics, spotlights, set building and projections at Lincoln High School and Broadway Rose Theatre), programs lightshows, films live productions, and runs A/V and livestreams for The Madeleine Parish.`,
    "## Code",
    bulletList(projects.filter(hasType("coding")).map(projectLine)),
    "## Lights",
    bulletList(projects.filter(hasType("lighting")).map(projectLine)),
    "## Film",
    bulletList(
      projects
        .filter(hasType("film", "technical theatre"))
        .map(projectLine),
    ),
    "## Work history",
    bulletList(work.map(workLine)),
    "## Awards",
    bulletList(awards.map(achievementLine)),
    "## Contact",
    contactBlock(),
    "---",
    footerBlock(),
  ]);
}

function codingMarkdown({ projects, work, achievements }) {
  return joinBlocks([
    "# Code",
    `${SITE.name} has been coding since 2019: JavaScript and Discord bots first, then web development and UI design, and now Next.js apps, freelance client sites, and workflow automation as a software development intern at PayLynxs.`,
    "## Current stack",
    bulletList(CODING_STACK),
    "## Coding projects",
    bulletList(projects.filter(hasType("coding")).map(projectLine)),
    "## Coding roles",
    bulletList(work.filter(hasType("coding")).map(workLine)),
    "## Coding competitions",
    bulletList(
      achievements
        .filter((entry) => entry.category === "award" && entry.type?.includes("coding"))
        .map(achievementLine),
    ),
    "---",
    footerBlock(),
  ]);
}

function lightshowsMarkdown({ projects, work, lightshows }) {
  const lightingProjects = projects.filter(
    (project) => hasType("lighting")(project) && project.id !== "lightshows",
  );

  return joinBlocks([
    "# Lights",
    `${SITE.name} designs and programs lightshows for EDM tracks, then renders them to video. ${LIGHTING_PIPELINE}`,
    "## Shows",
    lightshows.length
      ? bulletList(lightshows.map(lightshowLine))
      : "The rendered shows are embedded on the HTML page: " +
        absoluteUrl("/lightshows"),
    "More renders are on YouTube: " + SITE.youtube,
    lightingProjects.length ? "## Lighting projects" : null,
    lightingProjects.length
      ? bulletList(lightingProjects.map(projectLine))
      : null,
    "## Lighting in the theatre",
    bulletList(work.filter(hasType("lighting")).map(workLine)),
    "---",
    footerBlock(),
  ]);
}

function filmMarkdown({ projects, work }) {
  return joinBlocks([
    "# Film",
    `${SITE.name}'s film and video work: concert films of live theatre, projection design, livestreams, and lightshow renders.`,
    "## Films and video projects",
    bulletList(
      projects
        .filter(hasType("film", "video", "technical theatre"))
        .map(projectLine),
    ),
    "## Livestreaming and A/V",
    bulletList(work.filter(hasType("livestreaming", "a/v")).map(workLine)),
    "---",
    footerBlock(),
  ]);
}

function projectsMarkdown({ projects }) {
  return joinBlocks([
    "# Projects",
    `Everything ${SITE.name} has built, designed, lit or filmed. The HTML page lets you filter by type and by technology.`,
    bulletList(projects.map(projectLine)),
    "---",
    footerBlock(),
  ]);
}

function workListMarkdown({ work }) {
  return joinBlocks([
    "# Work",
    `Internships, research, A/V and technical theatre roles held by ${SITE.name}.`,
    ...work.map((workItem) =>
      joinBlocks([
        "## " + linkTo(workItem.name, "/work/" + workItem.id),
        workItem.location + " · " + workItem.dates,
        workDetailsBlock(workItem.details),
      ]).trimEnd(),
    ),
    "---",
    footerBlock(),
  ]);
}

const ACHIEVEMENT_GROUPS = [
  { category: "award", heading: "Awards and competitions" },
  { category: "certification", heading: "Certifications and exam scores" },
];

function achievementsMarkdown({ achievements }) {
  const known = new Set(ACHIEVEMENT_GROUPS.map((group) => group.category));
  const other = achievements.filter((entry) => !known.has(entry.category));

  return joinBlocks([
    "# Achievements",
    `${SITE.name}'s competition placements, awards, and language and exam certifications.`,
    ...ACHIEVEMENT_GROUPS.flatMap(({ category, heading }) => {
      const entries = achievements.filter((entry) => entry.category === category);
      if (!entries.length) return [];
      return [
        "## " + heading,
        ...entries.map((entry) =>
          joinBlocks([
            "### " +
              (entry.link ? linkTo(entry.name, entry.link) : entry.name) +
              " (" +
              entry.date +
              ")",
            entry.ranking ? "**" + entry.ranking + "**" : null,
            bulletList(entry.descriptions.map(cleanLine)),
            entry.scores?.length ? "**Scores**" : null,
            entry.scores?.length
              ? bulletList(
                  entry.scores.map(
                    (part) =>
                      part.name +
                      (part.score ? ": " + part.score : "") +
                      (part.date ? " (" + part.date + ")" : ""),
                  ),
                )
              : null,
          ]).trimEnd(),
        ),
      ];
    }),
    other.length ? "## Other" : null,
    other.length ? bulletList(other.map(achievementLine)) : null,
    "---",
    footerBlock(),
  ]);
}

function projectMarkdown(project) {
  return joinBlocks([
    "# " + project.name,
    cleanLine(project.description),
    "## Details",
    bulletList([
      "Page: " + absoluteUrl(projectPath(project)),
      project.url ? "Live project: " + project.url : null,
      project.type?.length ? "Type: " + project.type.join(", ") : null,
      project.technologies?.length
        ? "Built with: " + project.technologies.join(", ")
        : null,
      "By: " + SITE.name + " (" + SITE.url + ")",
    ]),
    "The full write-up, with screenshots, lives on the HTML page above.",
    "---",
    footerBlock(),
  ]);
}

function workMarkdown(workItem) {
  const details = workDetailsBlock(workItem.details);

  return joinBlocks([
    "# " + workItem.name,
    workItem.location + " · " + workItem.dates,
    details ? "## What the role involved" : null,
    details || null,
    "## Details",
    bulletList([
      "Page: " + absoluteUrl("/work/" + workItem.id),
      workItem.type?.length ? "Type: " + workItem.type.join(", ") : null,
      "Held by: " + SITE.name + " (" + SITE.url + ")",
    ]),
    "---",
    footerBlock(),
  ]);
}

const PAGE_RENDERERS = {
  "/": homeMarkdown,
  "/about": aboutMarkdown,
  "/coding": codingMarkdown,
  "/lightshows": lightshowsMarkdown,
  "/film": filmMarkdown,
  "/projects": projectsMarkdown,
  "/work": workListMarkdown,
  "/achievements": achievementsMarkdown,
};

/** `/300` → `/lightshows`, matching the page-number redirects in app/[page]. */
function resolvePageNumber(path) {
  const match = /^\/(\d{3})$/.exec(path);
  if (!match) return path;
  const page = STATIC_PAGES.find((entry) => entry.number === Number(match[1]));
  return page ? page.path : path;
}

function withDefaults(data) {
  return {
    projects: data?.projects ?? [],
    work: data?.work ?? [],
    achievements: data?.achievements ?? [],
    lightshows: data?.lightshows ?? [],
  };
}

/**
 * Renders the Markdown representation of a path.
 * Returns `{ status, body }`; unknown paths get a 404 with a Markdown body.
 */
export function renderMarkdown(rawPath, data) {
  const path = resolvePageNumber(normalizePath(rawPath));
  const content = withDefaults(data);

  const renderPage = PAGE_RENDERERS[path];
  if (renderPage) return { status: 200, body: renderPage(content) };

  const projectMatch = /^\/projects\/([^/]+)$/.exec(path);
  if (projectMatch) {
    const project = content.projects.find(
      (item) => item.id === projectMatch[1] && !item.projectPath,
    );
    if (project) return { status: 200, body: projectMarkdown(project) };
  }

  const workMatch = /^\/work\/([^/]+)$/.exec(path);
  if (workMatch) {
    const workItem = content.work.find((item) => item.id === workMatch[1]);
    if (workItem) return { status: 200, body: workMarkdown(workItem) };
  }

  return { status: 404, body: renderNotFoundMarkdown(path) };
}

/**
 * The Markdown body served for a 404. Explains the error and points at the
 * machine-readable indexes so an agent can recover without guessing.
 */
function renderNotFoundMarkdown(rawPath) {
  const path = normalizePath(rawPath);

  return joinBlocks([
    "# 404: Page not found",
    "There is no page at `" +
      path +
      "` on " +
      SITE.url +
      ". The URL may be mistyped, or the page may have been renamed or removed. Nothing was served for it, and no redirect applies.",
    "## Where to go instead",
    bulletList([
      "Agent instructions and page index: " + absoluteUrl(AGENT_FILES.llms),
      "Sitemap of every indexable URL: " + absoluteUrl(AGENT_FILES.sitemap),
      "Homepage: " + SITE.url,
    ]),
    "## Pages that do exist",
    pageIndexBlock(),
    "## Still stuck?",
    "Email " + SITE.email + " with the URL you expected to work.",
  ]);
}

/**
 * The llms.txt body, following the llms.txt convention: one H1, a blockquote
 * summary, then H2 sections of Markdown links.
 */
export function renderLlmsTxt(data) {
  const { projects, work, achievements, lightshows } = withDefaults(data);

  return joinBlocks([
    "# " + HEADLINE,
    "> " + SUMMARY + " " + SITE.url + " collects Sidd's coding projects, internships and freelance work, technical theatre, films, lightshows and awards.",
    "Every page on this domain also answers in Markdown. Send `Accept: text/markdown` to any URL and you get Markdown with `Vary: Accept`; send `Accept: text/html` and you get the normal page. Appending `.md` to a path works too. Each fixed page also has a three-digit number (`/300` redirects to `/lightshows`).",
    whenToUseSection(),
    "## Pages",
    pageIndexBlock(),
    "## Projects",
    bulletList(projects.map(projectLine)),
    "## Work",
    bulletList(work.map(workLine)),
    "## Achievements",
    bulletList(achievements.map(achievementLine)),
    lightshows.length ? "## Lightshows" : null,
    lightshows.length ? bulletList(lightshows.map(lightshowLine)) : null,
    "## Machine-readable files",
    bulletList([
      linkTo("llms.txt", AGENT_FILES.llms) + ": this file.",
      linkTo("sitemap.xml", AGENT_FILES.sitemap) + ": every indexable URL.",
      linkTo("robots.txt", AGENT_FILES.robots) +
        ": crawl rules and sitemap pointer.",
      linkTo("manifest.webmanifest", "/manifest.webmanifest") +
        ": web app manifest.",
      "JSON-LD: a schema.org `@graph` with `Person`, `Organization` and `WebSite` is embedded in every page's HTML.",
    ]),
    "## Contact",
    contactBlock(),
  ]);
}
