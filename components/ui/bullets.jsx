import { cn } from "@/lib/utils";

export function Bullets({ items, className }) {
  return (
    <ul className={cn("flex flex-col gap-y-1", className)}>
      {items.map((item, index) => (
        <li key={index} className="flex gap-x-3">
          <span
            aria-hidden="true"
            className="flex h-[1lh] shrink-0 items-center"
          >
            <span className="bg-edge size-1" />
          </span>
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}
