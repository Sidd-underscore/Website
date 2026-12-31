import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Iosevka_Charon, Jacquard_24, VT323 } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/site/shell";
import { SiteFooter } from "@/components/site/footer";
import { ScrollBar, ScrollbarScript } from "@/components/ui/win-scrollbar";
import { BADGE_PAGES } from "@/data/pages";
import { SITE } from "@/data/site.mjs";
import { buildJsonLd } from "@/lib/agent-content.mjs";
import { buildDirectory } from "@/lib/pages";

const iosevka = Iosevka_Charon({
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-iosevka",
  adjustFontFallback: false,
});

const jacquard = Jacquard_24({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-jacquard",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-vt323",
});

export const metadata = {
  title: { default: SITE.title, template: "%s / Sidd" },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  alternates: { canonical: "./" },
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

const jsonLd = JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c");

const directory = buildDirectory();

function TailwindIndicator() {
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
      <body className="text-paper flex min-h-dvh flex-col font-sans">
        <ScrollbarScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <SiteShell directory={directory} badgePages={BADGE_PAGES}>
          <main
            id="main"
            tabIndex={-1}
            className="bg-ink min-w-0 flex-1 pb-24 outline-none"
          >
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
