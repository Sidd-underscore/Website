/*
  The site's pages by number, with the line the index shows for each, the
  status screens and the four header badges. No heavy imports, so client
  components (the error screens, the shell) can read it cheaply.
*/

import { SITE } from "@/data/site.mjs";

export const SITE_NAME = "SIDD.STUDIO";

export const RESUME_URL = SITE.resume;

export const FIXED_PAGES = [
  { number: 100, path: "/", title: "Index", color: "paper" },
  { number: 101, path: "/about", title: "About Sidd", color: "blue" },
  { number: 200, path: "/coding", title: "Code", color: "green" },
  { number: 300, path: "/lightshows", title: "Lights", color: "yellow" },
  { number: 400, path: "/film", title: "Film", color: "magenta" },
  { number: 500, path: "/projects", title: "Projects", color: "paper" },
  { number: 600, path: "/work", title: "Work", color: "paper" },
  { number: 700, path: "/achievements", title: "Achievements", color: "paper" },
];

export const STATUS_PAGES = [
  { number: 401, path: "/401", title: "How did we get here?", color: "cyan" },
  { number: 403, path: "/403", title: "Access restricted", color: "magenta" },
  { number: 404, path: "/404", title: "Page not found", color: "yellow" },
];

export const STATUS_NUMBERS = STATUS_PAGES.map((page) => page.number);

export const BADGE_PAGES = [
  { key: "blue", number: 101, label: "About" },
  { key: "green", number: 200, label: "Code" },
  { key: "yellow", number: 300, label: "Lights" },
  { key: "magenta", number: 400, label: "Film" },
];
