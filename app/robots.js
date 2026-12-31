import { SITE } from "@/data/site";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/md",
      },
    ],
    sitemap: `${SITE.canonicalUrl}/sitemap.xml`,
    host: SITE.canonicalUrl,
  };
}
