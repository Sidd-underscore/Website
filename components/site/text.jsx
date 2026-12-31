import { cn } from "@/lib/utils";
import { CHECKER, TEXT, field } from "@/lib/colors";
import { Action } from "@/components/ui/action";
import { Hand } from "@/components/ui/hand";
import { PixelIcon } from "@/components/ui/pixel-icon";

export function Frame({ as: Tag = "div", face, className, ...props }) {
  return (
    <Tag
      data-face={face}
      className={cn("mx-auto w-full px-(--gutter)", className)}
      {...props}
    />
  );
}

export function Cursor() {
  return (
    <span
      aria-hidden="true"
      className="motion-safe:animate-blink h-[1ch] w-[1ch] select-none"
    />
  );
}

export function Label({ as: Tag = "span", className, ...props }) {
  return (
    <Tag className={cn("text-mute text-sm font-bold", className)} {...props} />
  );
}

export function Intro({ className, ...props }) {
  return <p className={cn("text-mute text-lg", className)} {...props} />;
}

function PageKey({ number, color = "paper" }) {
  return (
    <span
      className={cn("pixel inline-block shrink-0 px-[0.6ch]", field(color))}
    >
      <span aria-hidden="true">P{number}</span>
      <span className="sr-only">Page {number}</span>
    </span>
  );
}

function titleSize(title) {
  const { length } = String(title);
  if (length <= 8) return "text-7xl sm:text-9xl";
  if (length <= 14) return "text-5xl sm:text-7xl md:text-8xl lg:text-9xl";
  if (length <= 28) return "text-4xl md:text-6xl lg:text-7xl xl:text-8xl";
  return "text-4xl md:text-5xl lg:text-6xl xl:text-7xl";
}

const FACES = {
  about: {
    banner: "bg-blue text-paper p-3 md:p-4 lg:p-6",
    title:
      "text-5xl leading-[0.9] font-bold tracking-tight uppercase sm:text-7xl md:text-8xl lg:text-9xl 2xl:text-[10.5rem]",
    number: "bg-paper text-blue px-[0.3ch]",
  },
  code: {
    banner: "border-green text-green items-stretch gap-x-0 border-2",
    title:
      "font-pixel flex-1 px-[0.25em] py-[0.08em] text-6xl leading-[0.85] font-normal uppercase sm:text-8xl lg:text-[9rem] xl:text-[11rem] 2xl:text-[13rem]",
    number: "bg-green text-ink flex items-end px-[0.4ch] pb-[0.3em]",
    after: (
      <span
        aria-hidden="true"
        className="motion-safe:animate-blink ml-[0.08em] inline-block h-[0.62em] w-[0.42em] bg-current"
      />
    ),
  },
  lights: {
    banner: "bg-yellow text-ink p-3 md:p-4 lg:p-6",
    title:
      "font-poster text-7xl leading-[0.8] font-normal sm:text-8xl md:text-9xl lg:text-[9rem] xl:text-[11rem] 2xl:text-[13rem]",
  },
  film: {
    banner: "bg-magenta text-ink p-3 md:p-4 lg:p-6",
    title:
      "flex items-center gap-x-[0.15em] text-5xl leading-[0.9] font-bold tracking-[0.16em] uppercase sm:text-7xl md:text-8xl lg:text-9xl 2xl:text-[10.5rem]",
    before: <PixelIcon name="play" size={0.55} />,
  },
};

function FacedTitle({ face, number, title, id }) {
  const {
    banner,
    title: titleClass,
    number: numberClass,
    before,
    after,
  } = FACES[face];
  return (
    <div className={cn("flex items-end justify-between gap-x-4", banner)}>
      <h1 id={id} className={cn("min-w-0 wrap-anywhere", titleClass)}>
        {before}
        <span className="min-w-0">{title}</span>
        {after}
        <span className="sr-only"> Page {number}</span>
      </h1>
      <span
        aria-hidden="true"
        className={cn(
          "font-pixel shrink-0 text-2xl leading-none md:text-4xl lg:text-5xl 2xl:text-6xl",
          numberClass,
        )}
      >
        P{number}
      </span>
    </div>
  );
}

export function PageTitle({
  number,
  title,
  color = "paper",
  face,
  id,
  className,
  children,
}) {
  if (face) {
    return (
      <header className={cn("flex flex-col gap-y-5", className)}>
        <FacedTitle face={face} number={number} title={title} id={id} />
        {children}
      </header>
    );
  }
  return (
    <header className={cn("flex flex-col gap-y-4", className)}>
      <h1
        id={id}
        className={cn(
          "min-w-0 leading-[0.92] font-bold uppercase",
          titleSize(title),
        )}
      >
        {title}
      </h1>
      <div className="flex items-center gap-x-3">
        <span
          aria-hidden="true"
          className={cn(
            "h-[10px] min-w-0 flex-1 bg-size-[10px_10px]",
            CHECKER[color] ?? CHECKER.paper,
          )}
        />
        <PageKey number={number} color={color} />
      </div>
      {children}
    </header>
  );
}

export function SectionTitle({ id, title, className }) {
  return (
    <h2
      id={id}
      className={cn(
        "flex min-w-0 items-baseline gap-x-[0.35em] pb-2 text-2xl leading-[1.05] font-bold uppercase sm:text-3xl lg:text-4xl",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="bg-paper inline-block size-[0.5em] shrink-0"
      />
      <span className="min-w-0">{title}</span>
    </h2>
  );
}

export function PageRow({
  href,
  number,
  label,
  detail,
  color = "paper",
  className,
  wrapDetail = false,
  casing = false,
}) {
  const quiet = casing ? "text-ink" : "text-mute";
  const wrapped = Boolean(detail) && wrapDetail;
  const line = (
    <>
      <span
        className={cn(
          "min-w-0 shrink truncate decoration-1 underline-offset-[0.2em] group-hover:underline",
          casing && `px-[0.4ch] ${field(color)}`,
        )}
      >
        <Hand />
        {label}
      </span>
      {detail ? (
        <span
          className={cn("hidden min-w-0 shrink-2 truncate sm:inline", quiet)}
        >
          {detail}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        className={cn(
          "h-[4px] min-w-[1ch] flex-1 bg-[linear-gradient(to_left,currentColor_2px,transparent_0)] bg-size-[9px_4px] bg-right",
          casing
            ? "text-win-shade group-hover:text-ink"
            : "text-edge group-hover:text-mute",
        )}
      />
      <span className={cn("shrink-0", casing ? "text-ink" : "text-paper")}>
        {number}
      </span>
    </>
  );

  return (
    <Action
      href={href}
      newTab={href.startsWith("http")}
      className={cn(
        "group pixel px-[0.5ch]",
        casing
          ? "hover:bg-win-light focus-visible:bg-win-light"
          : "hover:bg-paper/8 focus-visible:bg-paper/8",
        wrapped ? "block" : "flex items-baseline gap-[1ch]",
        casing ? "text-ink" : (TEXT[color] ?? TEXT.paper),
        className,
      )}
    >
      {wrapped ? (
        <>
          <span className="flex items-baseline gap-[1ch]">{line}</span>
          <span className={cn("block truncate sm:hidden", quiet)}>
            {detail}
          </span>
        </>
      ) : (
        line
      )}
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
    label: page.title.toUpperCase(),
    number: page.number,
    color: page.color,
  };
}
