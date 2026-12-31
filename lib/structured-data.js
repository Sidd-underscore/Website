import { SITE } from "@/data/site";

const PERSON_ID = `${SITE.canonicalUrl}/#person`;
const ORGANIZATION_ID = `${SITE.canonicalUrl}/#organization`;
const WEBSITE_ID = `${SITE.canonicalUrl}/#website`;

const ICON_URL = `${SITE.canonicalUrl}/images/sidd-icon.svg`;
const EMAIL_LINK = `mailto:${SITE.email}`;
const PROFILES = [SITE.github, SITE.youtube];

const ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: SITE.city,
  addressRegion: SITE.region,
  addressCountry: SITE.country,
};

function contactPoint(contactType) {
  return {
    "@type": "ContactPoint",
    contactType,
    email: SITE.email,
    url: `${SITE.canonicalUrl}/contact`,
    availableLanguage: ["English", "French"],
    areaServed: "Worldwide",
  };
}

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.name,
  url: SITE.canonicalUrl,
  email: EMAIL_LINK,
  description: SITE.summary,
  image: ICON_URL,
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
  address: ADDRESS,
  sameAs: PROFILES,
  worksFor: { "@id": ORGANIZATION_ID },
};

const organization = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE.name,
  alternateName: "sidd.studio",
  url: SITE.canonicalUrl,
  description: SITE.summary,
  email: EMAIL_LINK,
  logo: ICON_URL,
  image: `${SITE.canonicalUrl}/opengraph-image.png`,
  founder: { "@id": PERSON_ID },
  foundingLocation: ADDRESS,
  address: ADDRESS,
  areaServed: "Worldwide",
  sameAs: PROFILES,
  contactPoint: [contactPoint("customer support"), contactPoint("sales")],
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE.name,
  alternateName: SITE.headline,
  url: SITE.canonicalUrl,
  description: SITE.summary,
  inLanguage: "en",
  publisher: { "@id": ORGANIZATION_ID },
  author: { "@id": PERSON_ID },
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [person, organization, website],
};
