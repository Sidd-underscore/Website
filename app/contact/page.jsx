import { TrustPage } from "@/components/site/trust-page";
import { PageRows } from "@/components/site/text";
import { SITE, SOCIALS } from "@/data/site.mjs";
import { CONTACT } from "@/data/trust.mjs";

export const metadata = {
  title: CONTACT.title,
  description: CONTACT.description,
};

const CHANNELS = [
  ...SOCIALS,
  { label: "Resume", detail: "Google Docs", href: SITE.resume, number: "Open" },
];

export default function ContactPage() {
  return (
    <TrustPage number={102} content={CONTACT}>
      <PageRows rows={CHANNELS} />
    </TrustPage>
  );
}
