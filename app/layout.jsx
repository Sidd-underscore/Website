import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Iosevka_Charon, Jacquard_24, VT323 } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/site/shell";
import { SiteFooter } from "@/components/site/footer";
import { ScrollBar, ScrollbarScript } from "@/components/ui/win-scrollbar";
import { buildJsonLd, SITE } from "@/lib/agent-content.mjs";
import { buildDirectory, BADGE_PAGES } from "@/lib/pages";

// Iosevka Charon carries the words: a quasi-proportional cut of Iosevka with
// slab-ish terminals, so reading text keeps a little of the machine.
const iosevka = Iosevka_Charon({
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-iosevka",
  // No metric-matched fallback exists for it; skip the size-adjust guess.
  adjustFontFallback: false,
});

// Jacquard 24 is blackletter drawn on a pixel grid: the poster face, kept for
// a page's one big moment.
const jacquard = Jacquard_24({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-jacquard",
});

// VT323 is the remote's voice: page numbers, keys, labels and code.
const vt323 = VT323({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-vt323",
});

export const metadata = {
  title: { default: SITE.title, template: "%s / Sidd" },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  // Relative, so every route gets its own canonical rather than the homepage's.
  alternates: { canonical: "./" },
  // No title or description here: Next derives og:/twitter: titles from each
  // page's own metadata, so a child page is attributed to itself.
  openGraph: {
    type: "website",
    siteName: SITE.name,
    url: "./",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

// schema.org identity graph, so agents can resolve who runs this domain.
const jsonLd = JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c");

// The page directory the remote and the badges jump by.
const directory = buildDirectory();

export function TailwindIndicator() {
  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="pixel bg-blue text-paper fixed bottom-12 left-1 z-50 px-[0.5ch]">
      <div className="block sm:hidden">xs</div>
      <div className="hidden sm:block md:hidden">sm</div>
      <div className="hidden md:block lg:hidden">md</div>
      <div className="hidden lg:block xl:hidden">lg</div>
      <div className="hidden xl:block 2xl:hidden">xl</div>
      <div className="hidden 2xl:block">2xl</div>
    </div>
  );
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${iosevka.variable} ${jacquard.variable} ${vt323.variable}`}
    >
      <body className="bg-ink text-paper min-h-dvh font-sans">
        {/* Before anything paints: marks <html> where the Windows 98
            scrollbars have to be drawn in HTML (Firefox). */}
        <ScrollbarScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <SiteShell directory={directory} badgePages={BADGE_PAGES}>
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
        </SiteShell>

        <ScrollBar page />
        <TailwindIndicator />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
