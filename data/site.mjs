export const SITE = {
  name: "Sidd",
  // The host that answers with a 200. Vercel redirects sidd.studio to it, so
  // canonicals, the sitemap and JSON-LD must all name this one.
  url: "https://www.sidd.studio",
  title: "Sidd",
  homeTitle: "Sidd: Software & Web Development, Film, Lighting Design",
  tagline: "I write code, make films, and am a theatrical lighting technician.",
  description:
    "I'm a software and web developer, filmmaker and theatrical lighting technician. Learn more about my coding projects, freelance and internship work, films, lightshows and awards.",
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

export const SOCIALS = [
  { label: "GITHUB", detail: "@Sidd-underscore", href: SITE.github, number: "OPEN", color: "green" },
  { label: "EMAIL", detail: SITE.email, href: "mailto:" + SITE.email, number: "SEND", color: "yellow" },
  { label: "YOUTUBE", detail: "@sidd-underscore", href: SITE.youtube, number: "OPEN", color: "magenta" },
];
