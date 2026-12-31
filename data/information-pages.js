import { SITE } from "@/data/site";

export const CONTACT = {
  title: "Contact",
  description: `Email me at ${SITE.email} about software/web development, lighting, film, or livestreaming work. I am based in Portland, Oregon but am open to travel for certain projects.`,
  intro: `Email is the best way to reach me: ${SITE.email}`,
  sections: [
    {
      id: "work-with-me",
      title: "Work with me",
      paragraphs: [
        "I take on freelance software development and web development, mostly websites and web apps built with Next.js, React and Tailwind CSS. I also do theatrical lighting, lightshow design, and projections for entertainment projects. My film and livestreaming work is through my production studio films.sidd.studio.",
        "In your first email, let me know what your project entails: what you're thinking of making, when you'll need it, and your budget range.",
      ],
    },
    {
      id: "where",
      title: "Where I am",
      paragraphs: [
        "I'm based in Portland, Oregon. I can do software and web projects remotely for people anywhere. My theatre, live A/V and film work is mostly in and around Portland. I am open to travel for certain projects. You can write to me in English or French.",
      ],
    },
    {
      id: "site-problems",
      title: "Something wrong here?",
      paragraphs: [
        "If a page is broken or something on this site is out of date, email me the address of the page and what you expected to see.",
      ],
    },
  ],
};

export const PRIVACY = {
  title: "Privacy",
  description:
    "When you visit, sidd.studio collects anonymous analytics and performance data. No accounts, no ads and no forms.",
  updated: "December 30, 2026",
  intro:
    "This site has no accounts, no forms, no ads and no newsletter. It does measure analytical data, and some pages play videos from YouTube.",
  sections: [
    {
      id: "hosting",
      title: "Hosting",
      paragraphs: [
        "Vercel hosts this site. Like any web host, it receives your IP address, your browser's details, and the page your browser requests in order to send you that page.",
      ],
    },
    {
      id: "analytics",
      title: "Analytics",
      paragraphs: [
        "I use Vercel Web Analytics to see which pages people visit. It records the page, the time, the site that referred you here (if applicable), your approximate location, and information about your device such as browser, operating system and device type.",
        "I also use Vercel Speed Insights to see how fast pages load. It records loading times along with the page, your country, network speed, browser, operating system and device type.",
        "Vercel says neither one is tied to your identity or IP address. Web Analytics uses no third-party cookies. Any identifiers used by Web Analytics and Speed Insights do not last longer than 24 hours.",
      ],
    },
    {
      id: "browser",
      title: "Saved in your browser",
      paragraphs: [
        "If you change the \"Use keyboard to type\" setting on the remote feature, your browser saves that choice in your browser's local storage and it never leaves your device. Clearing this site's cookies and data removes it.",
      ],
    },
    {
      id: "youtube",
      title: "YouTube videos",
      paragraphs: [
        "Videos on this website use YouTube's no-cookie player. They connect to YouTube only after you press play. Google's privacy policy covers what YouTube collects.",
      ],
    },
    {
      id: "email",
      title: "If you email me",
      paragraphs: [
        `I'll have your email address and whatever you wrote. To ask what I have from you, or to have it deleted, email ${SITE.email}.`,
      ],
    },
    {
      id: "other-sites",
      title: "Other sites",
      paragraphs: [
        "This page covers sidd.studio and www.sidd.studio. Projects on other subdomains, and sites I link to such as GitHub, YouTube and Google Docs, work differently and aren't covered here.",
      ],
    },
  ],
};
