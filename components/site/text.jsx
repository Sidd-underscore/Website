import { cn } from "@/lib/utils";
import { CHECKER, FIELD, TEXT } from "@/lib/colors";
import { Action } from "@/components/ui/action";
import { PixelIcon } from "@/components/ui/pixel-icon";

export function Frame({ face, className, ...props }) {
  return (
    <div
      data-face={face}
      className={cn("mx-auto w-full px-(--gutter)", className)}
      {...props}
    />
  );
}

export function Label({ as: Tag = "span", className, ...props }) {
  return (
    <Tag className={cn("text-mute text-sm font-bold", className)} {...props} />
  );
}

export function Intro({ children }) {
  return <p className="text-mute text-body-lg">{children}</p>;
}

function PageKey({ number, color }) {
  return (
    <span className={cn("pixel inline-block shrink-0 px-1.5", FIELD[color])}>
      <span aria-hidden="true">P{number}</span>
      <span className="sr-only">Page {number}</span>
    </span>
  );
}

const PAGE_TITLE = "even-capitals min-w-0 font-bold wrap-anywhere uppercase";

const FACES = {
  about: {
    banner: "bg-indigo-9 text-paper",
    title: "tracking-tight",
    number: "bg-paper text-indigo-9 px-1.5",
  },
  code: {
    banner:
      "border-green-11 text-green-11 items-stretch border-2 p-0 md:p-0 lg:p-0",
    title: "font-pixel flex-1 p-3 font-normal md:p-4 lg:p-6",
    number: "bg-green-11 text-ink flex items-end px-3 pb-3 md:pb-4 lg:pb-6",
    after: (
      <span
        aria-hidden="true"
        className="motion-safe:animate-blink ml-[0.1em] inline-block h-[0.735em] w-[0.5em] bg-current"
      />
    ),
  },
  lights: {
    banner: "bg-yellow-9 text-ink",
    title: "font-poster font-normal normal-case",
  },
  film: {
    banner: "bg-pink-11 text-ink",
    title: "flex items-center gap-x-[0.15em] tracking-[0.16em]",
    before: <PixelIcon name="play" size={0.55} />,
  },
};

function BannerTitle({ face, number, title }) {
  const style = FACES[face];
  return (
    <div
      className={cn(
        "flex items-end justify-between gap-x-4 p-3 md:p-4 lg:p-6",
        style.banner,
      )}
    >
      <h1 className={cn("text-page leading-[0.9]", PAGE_TITLE, style.title)}>
        {style.before}
        <span className="min-w-0">{title}</span>
        {style.after}
        <span className="sr-only"> Page {number}</span>
      </h1>
      <span
        aria-hidden="true"
        className={cn(
          "even-capitals font-pixel text-section shrink-0 leading-none",
          style.number,
        )}
      >
        P{number}
      </span>
    </div>
  );
}

function PlainTitle({ id, number, title, color, subpage }) {
  return (
    <>
      <h1
        id={id}
        className={cn(
          subpage ? "text-subpage leading-none" : "text-page leading-[0.9]",
          PAGE_TITLE,
        )}
      >
        {title}
      </h1>
      <div className="flex items-center gap-x-3">
        <span
          aria-hidden="true"
          className={cn(
            "h-[10px] min-w-0 flex-1 bg-size-[10px_10px]",
            CHECKER[color],
          )}
        />
        <PageKey number={number} color={color} />
      </div>
    </>
  );
}

export function PageTitle({
  id,
  number,
  title,
  color = "paper",
  face,
  subpage = false,
  className,
  children,
}) {
  return (
    <header className={cn("flex flex-col gap-y-5", className)}>
      {face ? (
        <BannerTitle face={face} number={number} title={title} />
      ) : (
        <PlainTitle
          id={id}
          number={number}
          title={title}
          color={color}
          subpage={subpage}
        />
      )}
      {children}
    </header>
  );
}

export const SECTION_TITLE =
  "even-capitals text-section min-w-0 leading-[1.05] font-bold uppercase";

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

function PageRow({
  href,
  number,
  label,
  detail,
  color = "paper",
  className,
  casing = false,
}) {
  return (
    <Action
      href={href}
      newTab={href.startsWith("http")}
      className={cn(
        "group pixel flex items-baseline gap-x-2 px-1 before:mr-0",
        detail && "flex-wrap sm:flex-nowrap",
        casing
          ? "text-ink hover:bg-win-light focus-visible:bg-win-light"
          : `${TEXT[color]} hover:bg-row-hover focus-visible:bg-row-hover`,
        className,
      )}
    >
      <span
        className={cn(
          "min-w-0 uppercase decoration-1 underline-offset-4 group-hover:underline",
          casing && `px-1 ${FIELD[color]}`,
        )}
      >
        {label}
      </span>
      {detail ? (
        <span
          className={cn(
            "order-last min-w-0 basis-full sm:order-none sm:basis-auto",
            casing ? "text-ink" : "text-mute",
          )}
        >
          {detail}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        className={cn(
          "h-[4px] min-w-2 flex-1 bg-[linear-gradient(to_left,currentColor_2px,transparent_0)] bg-size-[9px_4px] bg-right",
          casing
            ? "text-win-shade group-hover:text-ink"
            : "text-edge group-hover:text-mute",
        )}
      />
      <span
        className={cn("shrink-0 uppercase", casing ? "text-ink" : "text-paper")}
      >
        {number}
      </span>
    </Action>
  );
}

export function PageRows({ rows, className, rowClassName, ...props }) {
  return (
    <ul className={className}>
      {rows.map((row) => (
        <li key={row.label}>
          <PageRow className={rowClassName} {...props} {...row} />
        </li>
      ))}
    </ul>
  );
}

export function pageRow(page) {
  return {
    href: page.path,
    label: page.title,
    number: page.number,
    color: page.color,
  };
}
