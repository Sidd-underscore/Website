import { PixelIcon } from "@/components/ui/pixel-icon";
import { CHECKER_COLOR, FILL_COLOR } from "@/lib/colors";
import { cn } from "@/lib/utils";

export function PageIntro({ children }) {
  return <p className="text-muted text-body-large">{children}</p>;
}

function PageNumber({ number, color }) {
  return (
    <span
      className={cn("pixel inline-block shrink-0 px-1.5", FILL_COLOR[color])}
    >
      <span aria-hidden="true">P{number}</span>
      <span className="sr-only">Page {number}</span>
    </span>
  );
}

const TITLE = "even-capitals min-w-0 font-bold wrap-anywhere uppercase";

const BANNERS = {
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

function BannerTitle({ theme, number, title }) {
  const style = BANNERS[theme];
  return (
    <div
      className={cn(
        "flex items-end justify-between gap-x-4 p-3 md:p-4 lg:p-6",
        style.banner,
      )}
    >
      <h1 className={cn("text-page-title leading-[0.9]", TITLE, style.title)}>
        {style.before}
        <span className="min-w-0">{title}</span>
        {style.after}
        <span className="sr-only"> Page {number}</span>
      </h1>
      <span
        aria-hidden="true"
        className={cn(
          "even-capitals font-pixel text-section-title shrink-0 leading-none",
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
          subpage
            ? "text-subpage-title leading-none"
            : "text-page-title leading-[0.9]",
          TITLE,
        )}
      >
        {title}
      </h1>
      <div className="flex items-center gap-x-3">
        <span
          aria-hidden="true"
          className={cn(
            "h-[10px] min-w-0 flex-1 bg-size-[10px_10px]",
            CHECKER_COLOR[color],
          )}
        />
        <PageNumber number={number} color={color} />
      </div>
    </>
  );
}

export function PageTitle({
  id,
  number,
  title,
  color = "paper",
  theme,
  subpage = false,
  className,
  children,
}) {
  return (
    <header className={cn("flex flex-col gap-y-5", className)}>
      {theme ? (
        <BannerTitle theme={theme} number={number} title={title} />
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
