import { IndexPage } from "@/components/home/p100";
import { SITE } from "@/data/site.mjs";

export const metadata = {
  title: { absolute: SITE.homeTitle },
};

export default function Home() {
  return <IndexPage />;
}
