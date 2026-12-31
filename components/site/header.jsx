import NextLink from "next/link";
import { NavigationLink } from "@/components/site/navigation-link";
import { PageFrame } from "@/components/site/page-frame";
import { Grille } from "@/components/ui/pixel-art";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { BADGE_PAGES } from "@/data/pages";
import { cn } from "@/lib/utils";

const BADGES = {
  indigo: {
    badge: "bg-indigo-9 text-paper justify-center px-1",
    label: "text-entry-title font-bold tracking-tight uppercase",
    number: "bg-paper text-indigo-9 px-0.5 leading-none md:inline",
  },
  green: {
    badge: "border-green-11 bg-ink text-green-11 border",
    label: "pixel flex-1 px-1 text-center uppercase",
    number: "bg-green-11 text-ink h-full items-center px-1 md:flex",
  },
  yellow: {
    badge: "bg-yellow-9 text-ink justify-center px-1",
    label: "font-poster text-entry-title leading-none",
    number: "text-yellow-9 bg-ink px-0.5 leading-none md:inline",
  },
  pink: {
    badge: "bg-pink-11 text-ink justify-center px-1",
    icon: "play",
    label: "text-entry-title font-bold uppercase",
    number: "text-pink-11 bg-ink px-0.5 leading-none md:inline",
  },
};

function PageBadge({ page }) {
  const style = BADGES[page.color];
  return (
    <NavigationLink
      href={page.path}
      className={cn(
        "outline-ink relative flex h-7 w-full items-center gap-x-1 overflow-hidden whitespace-nowrap outline-offset-2 hover:outline-2 hover:outline-dashed focus-visible:outline-4 focus-visible:outline-dotted aria-[current=page]:outline-2",
        style.badge,
      )}
    >
      {style.icon ? <PixelIcon name={style.icon} size={0.6} /> : null}
      <span className={style.label}>{page.badge}</span>{" "}
      <span className={cn("pixel hidden", style.number)}>P{page.number}</span>
    </NavigationLink>
  );
}

function LogoText({ x, y, className }) {
  return (
    <text
      x={x}
      y={y}
      textLength="260"
      lengthAdjust="spacingAndGlyphs"
      className={className}
    >
      SIDD.STUDIO
    </text>
  );
}

function Logo() {
  return (
    <NextLink
      href="/"
      className="group flex h-8 w-44 shrink-0 items-center md:w-56"
    >
      <span className="sr-only">sidd.studio</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 262 18"
        className="h-auto w-full font-sans text-[20px] font-bold tracking-tighter italic"
      >
        <LogoText x={1} y={17} className="fill-paper" />
        <LogoText
          x={0}
          y={16}
          className="fill-ink md:group-hover:fill-indigo-9"
        />
      </svg>
    </NextLink>
  );
}

export function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="hand-none pixel bg-indigo-9 text-paper sr-only px-2 focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-50"
      >
        Skip to content
      </a>

      <header className="hand-none bg-windows text-ink shadow-windows-raised focus-dotted-ink tall:sticky relative top-0 z-40">
        <PageFrame className="pixel flex flex-wrap items-center gap-x-4 gap-y-2 py-2 whitespace-nowrap">
          <Logo />
          <span className="min-w-0 flex-1">
            <Grille />
          </span>

          <nav aria-label="Sections" className="w-full md:w-auto">
            <ul className="flex items-center gap-x-1.5 md:gap-x-2.5">
              {BADGE_PAGES.map((page) => (
                <li key={page.number} className="min-w-0 flex-1 md:flex-none">
                  <PageBadge page={page} />
                </li>
              ))}
            </ul>
          </nav>
        </PageFrame>
      </header>
    </>
  );
}
