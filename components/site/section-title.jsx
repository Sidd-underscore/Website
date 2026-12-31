import { cn } from "@/lib/utils";

export const SECTION_TITLE =
  "even-capitals text-section-title min-w-0 leading-[1.05] font-bold uppercase";

export function SectionTitle({ id, title }) {
  return (
    <h2
      id={id}
      className={cn(SECTION_TITLE, "flex items-baseline gap-x-3 pb-2")}
    >
      <span
        aria-hidden="true"
        className="bg-paper size-3 shrink-0 sm:size-4 lg:size-4.5"
      />
      <span className="min-w-0">{title}</span>
    </h2>
  );
}
