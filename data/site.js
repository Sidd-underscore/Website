export const SITE = {
  name: "Sidd",
  // The host that answers with a 200. Vercel redirects sidd.studio to it, so
  // canonicals, the sitemap and JSON-LD must all name this one.
  url: "https://www.sidd.studio",
  title: "Sidd",
  homeTitle: "Sidd: Software & Web Development, Film, Lighting Design",
  description:
    "I'm a software and web developer, filmmaker and theatrical lighting technician. Learn more about my coding projects, freelance and internship work, films, lightshows and awards.",
  headline:
    "Sidd: software and web developer, filmmaker and theatrical lighting technician",
  summary:
    "Sidd is a software and web developer, filmmaker and theatrical lighting technician in Portland, Oregon.",
  email: "hello@sidd.studio",
  city: "Portland",
  region: "OR",
  regionName: "Oregon",
  country: "US",
  github: "https://github.com/Sidd-underscore",
  youtube: "https://youtube.com/@sidd-underscore",
  resume:
    "https://docs.google.com/document/u/1/d/e/2PACX-1vQXvkuGlTvrrmcohbt0IMEwqICI7LXFGADMdX1dmSIJqNIKYZjiAamP3D5tZEEXJYuOZX0zUMpmSXoZ/pub",
};

export const YEARS_OF_CODING = new Date().getFullYear() - 2019;

export const SOCIALS = [
  {
    label: "GitHub",
    detail: "@Sidd-underscore",
    href: SITE.github,
    number: "Open",
    color: "green",
  },
  {
    label: "Email",
    detail: SITE.email,
    href: `mailto:${SITE.email}`,
    number: "Send",
    color: "indigo",
  },
  {
    label: "YouTube",
    detail: "@sidd-underscore",
    href: SITE.youtube,
    number: "Open",
    color: "pink",
  },
];
