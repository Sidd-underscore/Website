import { cn } from "@/lib/utils";

export function Bullets({ items, className }) {
  return (
    <ul className={cn("flex flex-col gap-y-1", className)}>
      {items.map((item, index) => (
        <li key={index} className="flex items-baseline gap-x-3">
          <span
            aria-hidden="true"
            className="bg-edge relative -top-1 size-1 shrink-0"
          />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}
