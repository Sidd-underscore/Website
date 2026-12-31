import { ButtonOrLink } from "@/components/ui/button-or-link";
import { FILL_COLOR, TEXT_COLOR } from "@/lib/colors";
import { cn } from "@/lib/utils";

const SURFACES = {
  page: {
    row: "hover:bg-row-hover focus-visible:bg-row-hover",
    detail: "text-muted",
    dots: "text-edge can-hover:min-w-hand group-hover:text-muted group-hover:min-w-0 group-focus-visible:min-w-0",
    number: "text-paper",
  },
  windows: {
    row: "text-ink hover:bg-windows-light focus-visible:bg-windows-light",
    detail: "text-ink",
    dots: "text-windows-shade group-hover:text-ink",
    number: "text-ink",
  },
};

function DirectoryRow({
  href,
  number,
  label,
  detail,
  color = "paper",
  surface,
  className,
}) {
  const style = SURFACES[surface];
  const isOnWindows = surface === "windows";
  return (
    <ButtonOrLink
      href={href}
      newTab={href.startsWith("http")}
      className={cn(
        "group pixel flex items-baseline gap-x-2 px-1 before:-mr-2",
        detail && "flex-wrap sm:flex-nowrap",
        style.row,
        !isOnWindows && TEXT_COLOR[color],
        className,
      )}
    >
      <span
        className={cn(
          "min-w-0 uppercase decoration-1 underline-offset-4 group-hover:underline",
          isOnWindows && `px-1 ${FILL_COLOR[color]}`,
        )}
      >
        {label}
      </span>
      {detail ? (
        <span
          className={cn(
            "order-last min-w-0 basis-full sm:order-none sm:basis-auto",
            style.detail,
          )}
        >
          {detail}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        className={cn(
          "h-[4px] min-w-2 flex-1 bg-[linear-gradient(to_left,currentColor_2px,transparent_0)] bg-size-[9px_4px] bg-right",
          style.dots,
        )}
      />
      <span className={cn("shrink-0 uppercase", style.number)}>{number}</span>
    </ButtonOrLink>
  );
}

export function DirectoryList({
  rows,
  surface = "page",
  className,
  rowClassName,
}) {
  return (
    <ul className={className}>
      {rows.map((row) => (
        <li key={row.label}>
          <DirectoryRow {...row} surface={surface} className={rowClassName} />
        </li>
      ))}
    </ul>
  );
}

export function directoryRow(page) {
  return {
    href: page.path,
    label: page.title,
    number: page.number,
    color: page.color,
  };
}
