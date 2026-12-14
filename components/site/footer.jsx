import NextLink from "next/link";
import { Wordmark } from "@/components/site/wordmark";
import { Frame, PageRow } from "@/components/site/text";
import { SOCIALS } from "@/data/site.mjs";


const IVY = [
  { letter: "I", href: "/images/i.jpg", className: "text-yellow" },
  { letter: "v", href: "/images/v.jpg", className: "text-green" },
  { letter: "y", href: "/images/y.jpg", className: "text-cyan" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line pt-8 pb-8">
      <Frame className="grid gap-x-12 gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,18rem)]">
        <nav aria-label="Elsewhere">
          <ul>
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <PageRow
                  href={social.href}
                  label={social.label}
                  detail={social.detail}
                  number={social.number}
                  color={social.color}
                  wrapDetail
                />
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-y-3">
          <NextLink
            href="/"
            aria-label="Sidd, back to the index"
            className="block w-[14rem] max-w-full"
          >
            <Wordmark />
          </NextLink>
          <p className="text-mute">
            {IVY.map((part) => (
              <a
                key={part.letter}
                href={part.href}
                className={`font-bold underline decoration-1 underline-offset-[0.2em] hover:text-paper ${part.className}`}
              >
                {part.letter}
              </a>
            ))}{" "}
            says hi!
          </p>
        </div>
      </Frame>
    </footer>
  );
}
