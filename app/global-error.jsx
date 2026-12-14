"use client";

import { Iosevka_Charon, VT323 } from "next/font/google";
import NextLink from "next/link";
import "./globals.css";
import { StatusScreen, TestCard } from "@/components/site/status";
import { buttonClass } from "@/components/site/text";

const iosevka = Iosevka_Charon({
  weight: ["400", "500", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-iosevka",
  adjustFontFallback: false,
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-vt323",
});

// Replaces the root layout when the layout itself fails
export default function GlobalError({ error, retry, reset }) {
  const tryAgain = retry ?? reset;

  return (
    <html lang="en" className={`${iosevka.variable} ${vt323.variable}`}>
      <body className="bg-ink text-paper min-h-dvh font-sans">
        <title>Something broke / Sidd</title>
        <header className="border-line border-b">
          <div className="page-frame pixel flex gap-x-4 py-1">
            <NextLink href="/" className="text-paper hover:text-yellow">
              SIDD.STUDIO
            </NextLink>
            <span className="text-mute">P500</span>
          </div>
        </header>
        <main>
          <StatusScreen
            number={500}
            color="red"
            title="Something broke"
            numeral={<TestCard caption="THE WHOLE SITE IS DOWN" />}
          >
            <p className="text-body-lg max-w-[52ch] leading-snug">
              The whole site failed to load, not just this page. Wait a moment
              and try again.
            </p>
            {error?.digest ? (
              <p className="pixel text-mute">
                ERROR CODE <span className="text-paper">{error.digest}</span>
              </p>
            ) : null}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => tryAgain()}
                className={buttonClass("solid", "red")}
              >
                Try again
              </button>
              <NextLink href="/" className={buttonClass("outline")}>
                Back to the index
              </NextLink>
            </div>
          </StatusScreen>
        </main>
      </body>
    </html>
  );
}
