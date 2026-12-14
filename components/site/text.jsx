import NextLink from "next/link";
import { cn } from "@/lib/utils";
import { PixelIcon } from "@/components/ui/pixel-icon";

/*
  Titles, keys and rows shared by every page. Server components: no state.
  Content is Iosevka Charon; the remote's parts (page numbers, keys, directory
  rows) are VT323, through the `pixel` utility.
*/

// Text in a colour. Blue is too dark to read on black, so blue text is white.
const TEXT = {
  paper: "text-paper",
  red: "text-red",
  green: "text-green",
  yellow: "text-yellow",
  blue: "text-paper",
  magenta: "text-magenta",
  cyan: "text-cyan",
  mute: "text-mute",
  ink: "text-ink",
  accent: "text-accent",
};

// A coloured field with the text colour that reads on it.
const FIELD = {
  paper: "bg-paper text-ink",
  red: "bg-red text-ink",
  green: "bg-green text-ink",
  yellow: "bg-yellow text-ink",
  blue: "bg-blue text-paper",
  magenta: "bg-magenta text-ink",
  cyan: "bg-cyan text-ink",
  ink: "bg-ink text-paper",
  accent: "bg-accent text-ink",
};

// A plain block of colour: key squares, strips, bars.
const BLOCK = {
  paper: "bg-paper",
  red: "bg-red",
  green: "bg-green",
  yellow: "bg-yellow",
  blue: "bg-blue",
  magenta: "bg-magenta",
  cyan: "bg-cyan",
  accent: "bg-accent",
};

// The checker strip under a title takes its colour from `currentColor`.
const STRIP = {
  paper: "text-paper",
  red: "text-red",
  green: "text-green",
  yellow: "text-yellow",
  blue: "text-blue",
  magenta: "text-magenta",
  cyan: "text-cyan",
};

const SOLID_BUTTON = {
  yellow: "border-yellow bg-yellow text-ink hover:border-paper hover:bg-paper [--key-shadow:var(--color-yellow)]",
  green: "border-green bg-green text-ink hover:border-paper hover:bg-paper [--key-shadow:var(--color-green)]",
  red: "border-red bg-red text-ink hover:border-paper hover:bg-paper [--key-shadow:var(--color-red)]",
  blue: "border-blue bg-blue text-paper hover:border-paper hover:bg-paper hover:text-ink [--key-shadow:var(--color-blue)]",
  cyan: "border-cyan bg-cyan text-ink hover:border-paper hover:bg-paper [--key-shadow:var(--color-cyan)]",
  magenta: "border-magenta bg-magenta text-ink hover:border-paper hover:bg-paper [--key-shadow:var(--color-magenta)]",
  paper: "border-paper bg-paper text-ink hover:border-yellow hover:bg-yellow [--key-shadow:var(--color-paper)]",
};

export function textColour(name) {
  return TEXT[name] ?? TEXT.paper;
}

function fieldColour(name) {
  return FIELD[name] ?? FIELD.blue;
}

export function blockColour(name) {
  return BLOCK[name] ?? BLOCK.paper;
}

/**
 * The button shape: a pixel-font key with a 2px edge. "solid" is filled in a
 * colour and means the main action; "outline" is everything else.
 */
export function buttonClass(variant = "solid", color = "yellow") {
  return cn(
    "key-lift pixel inline-flex w-fit cursor-pointer items-center gap-x-[0.6ch] border-2 px-[1ch] uppercase disabled:cursor-default",
    variant === "outline"
      ? "border-edge text-paper hover:border-paper hover:bg-paper hover:text-ink disabled:border-line disabled:text-edge disabled:hover:bg-transparent"
      : (SOLID_BUTTON[color] ?? SOLID_BUTTON.yellow),
  );
}

/** Page frame: whole-width content inside the gutters. */
export function Frame({ as: Tag = "div", className, children, ...props }) {
  return (
    <Tag className={cn("page-frame", className)} {...props}>
      {children}
    </Tag>
  );
}

/** A page's number as a coloured key, the number the remote jumps to. */
function PageKey({ number, color = "paper", className }) {
  return (
    <span className={cn("pixel inline-block shrink-0 px-[0.6ch]", fieldColour(color), className)}>
      <span aria-hidden="true">P{number}</span>
      <span className="sr-only">Page {number}</span>
    </span>
  );
}

/** Sizes a page title so its longest word always fits on one line. */
function titleSize(text) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const longest = Math.max(4, ...words.map((word) => word.length));
  const total = String(text).length;
  // Short titles fill the line; longer ones settle into a few lines, and the
  // longest settle smaller still so they don't take over the screen.
  const chars =
    total <= 14
      ? Math.max(longest, total)
      : Math.max(longest, total > 28 ? 30 : 22);
  return { "--longest": longest, "--chars": chars };
}

function FacedTitle({ face, number, title, as: Tag, id }) {
  const key = (
    <span className="sr-only"> Page {number}</span>
  );
  if (face === "about") {
    return (
      <div className="bg-blue text-paper flex items-end justify-between gap-x-4 px-[clamp(0.75rem,2vw,1.5rem)] py-[clamp(0.75rem,2vw,1.5rem)]">
        <Tag id={id} className="face-title face-about min-w-0">
          {title}
          {key}
        </Tag>
        <span aria-hidden="true" className="face-number bg-paper text-blue shrink-0 px-[0.3ch]">
          P{number}
        </span>
      </div>
    );
  }
  if (face === "code") {
    return (
      <div className="border-green flex items-stretch border-2">
        <Tag id={id} className="face-title face-code text-green min-w-0 flex-1 px-[0.25em] py-[0.08em]">
          {title}
          <span aria-hidden="true" className="glyph-cursor" />
          {key}
        </Tag>
        <span aria-hidden="true" className="face-number bg-green text-ink flex shrink-0 items-end px-[0.4ch] pb-[0.3em]">
          P{number}
        </span>
      </div>
    );
  }
  if (face === "lights") {
    return (
      <div className="bg-yellow text-ink flex items-end justify-between gap-x-4 px-[clamp(0.75rem,2vw,1.5rem)] pt-[clamp(0.5rem,1.5vw,1rem)] pb-[clamp(0.75rem,2vw,1.5rem)]">
        <Tag id={id} className="face-title face-lights min-w-0">
          {title}
          {key}
        </Tag>
        <span aria-hidden="true" className="face-number shrink-0">
          P{number}
        </span>
      </div>
    );
  }
  return (
    <div className="bg-magenta text-ink flex items-end justify-between gap-x-4 px-[clamp(0.75rem,2vw,1.5rem)] py-[clamp(0.75rem,2vw,1.5rem)]">
      <Tag id={id} className="face-title face-film flex min-w-0 items-center gap-x-[0.15em]">
        <PixelIcon name="play" size={0.55} className="shrink-0" />
        <span className="min-w-0">{title}</span>
        {key}
      </Tag>
      <span aria-hidden="true" className="face-number shrink-0">
        P{number}
      </span>
    </div>
  );
}

/**
 * How a page opens: its title as large as the screen allows, then a strip of
 * checkers in the page's colour ending in its page number. The four section
 * pages (`face`) open like their badge instead.
 */
export function PageTitle({
  number,
  title,
  text,
  color = "paper",
  face,
  as: Tag = "h1",
  id,
  className,
  children,
}) {
  if (face) {
    return (
      <header className={cn("flex flex-col gap-y-5", className)}>
        <FacedTitle face={face} number={number} title={title} as={Tag} id={id} />
        {children}
      </header>
    );
  }
  return (
    <header className={cn("flex flex-col gap-y-4", className)}>
      <Tag id={id} className="page-title min-w-0" style={titleSize(text ?? title)}>
        {title}
      </Tag>
      <div className="flex items-center gap-x-3">
        <span
          aria-hidden="true"
          className={cn("checker-strip min-w-0 flex-1", STRIP[color] ?? STRIP.paper)}
        />
        <PageKey number={number} color={color} />
      </div>
      {children}
    </header>
  );
}

/** The technologies behind a piece of work, as plain pixel tags. */
export function TechList({ items, color = "green", className }) {
  return (
    <ul
      aria-label="Technologies"
      className={cn("pixel flex flex-wrap gap-x-[1.5ch] gap-y-1 uppercase", textColour(color), className)}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function SectionTitle({
  id,
  title,
  color = "paper",
  meta,
  as: Tag = "h2",
  className,
  children,
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-4 gap-y-2 pb-2",
        className,
      )}
    >
      <Tag id={id} className="section-title flex min-w-0 items-baseline gap-x-[0.35em]">
        <span
          aria-hidden="true"
          className={cn("inline-block size-[0.5em] shrink-0", blockColour(color))}
        />
        <span className="min-w-0">{title}</span>
      </Tag>
      {meta ? <span className="pixel shrink-0 text-mute">{meta}</span> : null}
      {children}
    </div>
  );
}

function isExternal(href) {
  return /^(https?:|mailto:)/.test(href) || href.endsWith(".txt");
}

/**
 * One line of a directory: label, dotted leader, page number, in the
 * remote's pixel type. The whole row is the link. Narrow screens drop the
 * detail, unless `wrapDetail` keeps it on a line of its own (an email
 * address is the point of its row).
 */
export function PageRow({
  href,
  number,
  label,
  detail,
  color = "paper",
  numberColor = "paper",
  className,
  external,
  wrapDetail = false,
}) {
  const outside = external ?? isExternal(href);
  const Component = outside ? "a" : NextLink;
  const wrapped = Boolean(detail) && wrapDetail;
  const line = (
    <>
      <span className="row-label min-w-0 shrink truncate group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[0.2em]">
        {label}
      </span>
      {detail ? (
        <span className="hidden min-w-0 shrink-[2] truncate text-mute sm:inline">
          {detail}
        </span>
      ) : null}
      <span className="leader group-hover:text-mute" aria-hidden="true" />
      <span className={cn("shrink-0", textColour(numberColor))}>{number}</span>
    </>
  );

  return (
    <Component
      href={href}
      {...(outside && href.startsWith("http")
        ? { target: "_blank", rel: "noreferrer" }
        : {})}
      className={cn(
        "group pixel px-[0.5ch] hover:bg-paper/8 focus-visible:bg-paper/8",
        wrapped ? "block" : "flex items-baseline gap-[1ch]",
        textColour(color),
        className,
      )}
    >
      {wrapped ? (
        <>
          <span className="flex items-baseline gap-[1ch]">{line}</span>
          <span className="block truncate text-mute sm:hidden">{detail}</span>
        </>
      ) : (
        line
      )}
    </Component>
  );
}
