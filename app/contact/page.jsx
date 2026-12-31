import { DirectoryList } from "@/components/site/directory-list";
import { InformationPage } from "@/components/site/information-page";
import { CONTACT } from "@/data/information-pages";
import { SITE, SOCIALS } from "@/data/site";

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
    <InformationPage number={102} content={CONTACT}>
      <DirectoryList rows={CHANNELS} />
    </InformationPage>
  );
}
