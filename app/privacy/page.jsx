import { InformationPage } from "@/components/site/information-page";
import { PRIVACY } from "@/data/information-pages";

export const metadata = {
  title: PRIVACY.title,
  description: PRIVACY.description,
};

export default function PrivacyPage() {
  return (
    <InformationPage
      number={103}
      content={PRIVACY}
      meta={`Last updated ${PRIVACY.updated}`}
    />
  );
}
