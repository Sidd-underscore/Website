# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Confirmed by Sidd (Dec 2026), in no particular order:

- **Employers and recruiters** reviewing Sidd for internships or jobs, checking skills, experience and proof of delivery.
- **Freelance clients** deciding whether to hire Sidd for a website or project.
- **The creative and EDM community**: lighting, livestream, music and developer peers who find the lightshows on YouTube and might share or collaborate.

College admissions readers were offered as an audience and not chosen.

## Product Purpose

sidd.studio is the personal portfolio of Sidd, a developer, filmmaker and theatrical lighting technician, who is also a high school student. It collects his coding projects, freelance and internship work, films, lightshows and awards, and routes visitors to email, the resume, GitHub and YouTube.

Success: a visitor leaves remembering that one person does code, lights and film at once, and knows how to get in touch.

## Positioning

The range is the point. The same person ships production software (a paid internship, a marketplace for 700k+ DaVinci Resolve editors, an award-winning civic app), runs live events (lighting, A/V, livestreams, theatre tech) and designs lightshows for EDM tracks. Most portfolios show one discipline; this one shows three as equals.

## Operating Context

- Visitors arrive from the resume, GitHub, YouTube lightshows, social links and search.
- Agents read the site too: every page answers `Accept: text/markdown` (and `.md` URLs) through `proxy.js` and `app/md/[[...slug]]/route.js`, alongside `llms.txt`, `sitemap.xml` and JSON-LD built in `lib/agent-content.mjs`. Page content and its Markdown twin must stay in step.
- Hosted on Vercel with Vercel Analytics and Speed Insights.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind CSS 4, `motion`, Radix UI primitives; JavaScript only (no TypeScript sources).
- Content lives in `data/` (site identity, pages, projects, work, achievements, technologies, films, shows and the About page); pages read from these, never from copies. `lib/lightshows.js` builds the render list from the image folder.
- Routes: `/`, `/about`, `/coding`, `/design`, `/lightshows`, `/projects`, `/projects/[id]`, `/work`, `/work/[id]`, plus `llms.txt`, sitemap, robots, manifest and OG images.
- Error states: 404 (`not-found`), runtime errors (`error`), root failures (`global-error`). The site has no authentication, so 401/403 only appear if code invokes them.
- Existing motion code respects `prefers-reduced-motion`; keep that behavior.

## Brand Commitments

- Name **Sidd** / **SIDD**, domain **sidd.studio**, email **hello@sidd.studio**.
- Assets to keep: the pixel gradient "sidd" wordmark (`public/images/sidd-wordmark.svg`, drawn on a grid from the sticker in `public/images/sidd.svg` and `public/images/sidd-filled.svg`), the Y2K icon sprite (`public/icons.svg`, wrapped by `components/ui/icon.jsx`) and the globe-and-star mark (`public/worldwideAlert.svg`).
- Sidd's binding aesthetic brief: brutalist and Y2K-esque, with the pixelized elements, the icons and the checkerboard patterns kept and emphasized. The current execution "feels a lot like AI slop"; that is the failure to escape.
- Binding references Sidd supplied: ISOxo's HARDCOREDIVA tour poster, Ninajirachi's photography and Dark Crystal tour posters, Dom Dolla's tour posters, and John Summit's CTRL ESCAPE tour (poster, CRT and DOS-style tracklist).
- Voice: first person, casual and enthusiastic ("I code, produce films, design lights, and more..."). Copy may be rewritten for the redesign as long as every fact stays true.
- Footer easter egg: "Ivy says hi!" links to photos of Ivy, Sidd's dog (`public/images/i.jpg`, `v.jpg`, `y.jpg`).

## Evidence on Hand

- Work (`data/work.js`): Software Development Intern at PayLynxs (Summer 2026 to present); Research Assistant at Rebound Orthopedics & Neurosurgery (Summer 2025); A/V and livestreaming at The Madeleine Parish (2023 to present); theatrical technician around Portland (2023 to present), including Lincoln High School Drama and an internship at Broadway Rose Theatre.
- Projects (`data/projects.js`): PREP (Congressional App Challenge honorable mention, 2025), RESOLVED Marketplace (700k+ editor community, 2,500+ customers, 4.9/5 rating), projections for Lincoln High School's "Amélie", the Lincoln HS Computer Science Association site, PurAI's website, cobalt-ext, and the lightshows practice, with screenshots and photos under `public/images/projects/`.
- Achievements (`data/achievements.js`): Oregon Cybersecurity Challenge Cup (1st place, championship round, 2026), Congressional App Challenge (2025), George Fox University HS Programming Contest (2024), DELF B1/B2, IB and AP scores.
- Lightshows (`lib/lightshows.js`): YouTube lightshows for tracks by ISOKNOCK, Martin Garrix, DJ Isaac, Chase & Status, KSHMR, Knock2, Daft Punk, REZZ & NGHTMRE and Fred again.., with Capture visualization renders under `public/images/projects/lightshows/snapshots/`.
- Coding history (`components/coding/splash.jsx`): started in 2019 with JavaScript and Discord bots.
- Resume: a published Google Doc linked from the About page.
- Absent, do not fabricate: a portrait photo of Sidd, testimonials, client logos beyond the projects above, and follower or view counts.

## Product Principles

1. **Three disciplines, one person.** Code, lights and film appear as equals; no page frames one as a side hobby.
2. **Prove, don't claim.** Every claim on the site maps to a real role, project, award or lightshow in `lib/`.
3. **Unique over safe.** The site must feel authored by Sidd, not assembled from a template; interaction is part of the portfolio, not decoration.
4. **Fast to scan.** Recruiters and clients can find what Sidd does and how to reach him within seconds, even on the loudest page.
5. **Readable by people and agents.** Markdown, llms.txt and JSON-LD stay accurate whenever page content changes.
