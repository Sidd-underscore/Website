import { SITE } from "@/data/site.mjs";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/md",
      },
    ],
    sitemap: SITE.url + "/sitemap.xml",
    host: SITE.url,
  };
}
