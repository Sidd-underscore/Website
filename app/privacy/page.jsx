import { TrustPage } from "@/components/site/trust-page";
import { PRIVACY } from "@/data/trust.mjs";

export const metadata = {
  title: PRIVACY.title,
  description: PRIVACY.description,
};

export default function PrivacyPage() {
  return (
    <TrustPage
      number={103}
      content={PRIVACY}
      meta={"Last updated " + PRIVACY.updated}
    />
  );
}
