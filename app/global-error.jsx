"use client";

import NextLink from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { ErrorMessage } from "@/components/status/error-message";
import { StatusScreen } from "@/components/status/status-screen";
import { TestCard } from "@/components/status/test-card";
import { fontVariables } from "./fonts";
import "./globals.css";

// Replaces the root layout when the layout itself fails
export default function GlobalError({ error, retry }) {
  return (
    <html lang="en" className={`dark ${fontVariables}`}>
      <body className="bg-ink text-paper min-h-dvh font-sans">
        <title>Something broke / Sidd</title>
        <header className="hand-none bg-windows text-ink shadow-windows-raised focus-dotted-ink">
          <PageFrame className="pixel flex gap-x-4 py-1">
            <NextLink href="/" className="hover:underline">
              SIDD.STUDIO
            </NextLink>
            <span>P500</span>
          </PageFrame>
        </header>
        <main>
          <StatusScreen
            number={500}
            color="red"
            title="Something broke"
            illustration={<TestCard caption="THE WHOLE SITE IS DOWN" />}
          >
            <ErrorMessage code={error?.digest} onRetry={retry}>
              The whole site failed to load, not just this page. Wait a moment
              and try again.
            </ErrorMessage>
          </StatusScreen>
        </main>
      </body>
    </html>
  );
}
