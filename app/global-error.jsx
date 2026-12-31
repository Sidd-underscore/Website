"use client";

import { Iosevka_Charon, VT323 } from "next/font/google";
import NextLink from "next/link";
import "./globals.css";
import { Frame } from "@/components/site/text";
import { ErrorMessage, StatusScreen, TestCard } from "@/components/site/status";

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
        <header className="bg-win text-ink shadow-win-raised focus-dotted-ink">
          <Frame className="pixel flex gap-x-4 py-1">
            <NextLink href="/" className="hover:text-blue">
              SIDD.STUDIO
            </NextLink>
            <span>P500</span>
          </Frame>
        </header>
        <main>
          <StatusScreen
            number={500}
            color="red"
            title="Something broke"
            numeral={<TestCard caption="THE WHOLE SITE IS DOWN" />}
          >
            <ErrorMessage code={error?.digest} onRetry={tryAgain}>
              The whole site failed to load, not just this page. Wait a moment
              and try again.
            </ErrorMessage>
          </StatusScreen>
        </main>
      </body>
    </html>
  );
}
