import NextLink from "next/link";
import { Wordmark } from "@/components/site/wordmark";
import { Frame, PageRow } from "@/components/site/text";
import { SOCIALS } from "@/data/site.mjs";
import { buildDirectory } from "@/lib/pages";

// Every page you can key in; the status screens don't count.
const pageCount = buildDirectory().filter((page) => !page.hidden).length;

export function SiteFooter() {
  return (
    <footer className="border-line mt-24 border-t pt-8 pb-8">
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
            className="block w-56 max-w-full"
          >
            <Wordmark />
          </NextLink>
        </div>
      </Frame>
    </footer>
  );
}
