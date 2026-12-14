import { Searching } from "@/components/site/searching";
import { StatusScreen } from "@/components/site/status";

export const metadata = {
  title: "Page not found",
  description:
    "There's no page at this address on sidd.studio. Pick another one from the index.",
};

export default function NotFound() {
  return (
    <StatusScreen number={404} color="yellow" title="Page not found">
      <Searching />
    </StatusScreen>
  );
}
