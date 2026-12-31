export const FIXED_PAGES = [
  { number: 100, path: "/", title: "Index", color: "paper" },
  {
    number: 101,
    path: "/about",
    title: "About Sidd",
    badge: "About",
    color: "indigo",
  },
  {
    number: 200,
    path: "/coding",
    title: "Code",
    badge: "Code",
    color: "green",
  },
  {
    number: 300,
    path: "/lightshows",
    title: "Lights",
    badge: "Lights",
    color: "yellow",
  },
  {
    number: 400,
    path: "/film",
    title: "Film",
    badge: "Film",
    color: "pink",
  },
  { number: 500, path: "/projects", title: "Projects", color: "paper" },
  { number: 600, path: "/work", title: "Work", color: "paper" },
  { number: 700, path: "/achievements", title: "Achievements", color: "paper" },
];

export const BADGE_PAGES = FIXED_PAGES.filter((page) => page.badge);

export const INFORMATION_PAGES = [
  { number: 102, path: "/contact", title: "Contact", color: "paper" },
  { number: 103, path: "/privacy", title: "Privacy", color: "paper" },
];

export const STATUS_PAGES = [
  { number: 401, path: "/401", title: "How did we get here?", color: "cyan" },
  { number: 403, path: "/403", title: "Access restricted", color: "pink" },
  { number: 404, path: "/404", title: "Page not found", color: "indigo" },
];
