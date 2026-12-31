import { ButtonOrLink } from "@/components/ui/button-or-link";
import { cn } from "@/lib/utils";

export function WindowsListRow({
  number,
  title,
  active,
  truncate = false,
  ...props
}) {
  return (
    <ButtonOrLink
      className={cn(
        "group focus-dotted-paper focus-inset-2 hover:bg-indigo-9 hover:text-paper focus-visible:bg-indigo-9 focus-visible:text-paper flex w-full cursor-pointer gap-x-2 px-1 text-left",
        active ? "bg-indigo-9 text-paper" : "text-ink",
      )}
      {...props}
    >
      <span
        className={cn(
          "group-hover:text-paper group-focus-visible:text-paper",
          active ? "text-paper" : "text-indigo-9",
        )}
      >
        {number}
      </span>
      <span className={cn("min-w-0", truncate && "truncate")}>{title}</span>
    </ButtonOrLink>
  );
}
