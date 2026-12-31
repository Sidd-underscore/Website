import { cn } from "@/lib/utils";

export function Label({ as: Tag = "span", className, ...props }) {
  return (
    <Tag className={cn("text-muted text-sm font-bold", className)} {...props} />
  );
}
