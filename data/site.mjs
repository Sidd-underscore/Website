/*
  Who runs the site and how to reach him, in one place: the footer, Say hi,
  About, the Lights page, the JSON-LD and the agent files all read from here.
  It imports nothing, so the Edge runtime and plain Node can load it too.
*/

export const SITE = {
  name: "Sidd",
  url: "https://sidd.studio",
  title: "Sidd",
  tagline: "I write code, make films, and am a theatrical lighting technician.",
  description:
    "I'm a developer, filmmaker and theatrical lighting technician. Learn more about my coding projects, freelance and internship work, films, lightshows and awards.",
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
