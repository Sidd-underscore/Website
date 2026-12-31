import { slateDark } from "@radix-ui/colors";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { RemoteControl } from "@/components/remote/remote-control";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import {
  WindowsScrollbar,
  WindowsScrollbarScript,
} from "@/components/ui/windows-scrollbar";
import { SITE } from "@/data/site";
import { directory } from "@/lib/pages";
import { structuredData } from "@/lib/structured-data";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata = {
  title: { default: SITE.title, template: "%s / Sidd" },
  description: SITE.description,
  metadataBase: new URL(SITE.canonicalUrl),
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
  themeColor: slateDark.slate1,
  colorScheme: "dark",
};

const structuredDataJson = JSON.stringify(structuredData).replace(
  /</g,
  "\\u003c",
);

function TailwindIndicator() {
  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="pixel bg-indigo-9 text-paper fixed bottom-12 left-1 z-50 px-1">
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
      className={`dark ${fontVariables}`}
    >
      <body className="text-paper flex min-h-dvh flex-col font-sans">
        <WindowsScrollbarScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredDataJson }}
        />
        <SiteHeader />
        <RemoteControl directory={directory} />
        <main
          id="main"
          tabIndex={-1}
          className="bg-ink min-w-0 flex-1 pb-24 outline-none"
        >
          {children}
        </main>
        <SiteFooter />

        <WindowsScrollbar page />
        <TailwindIndicator />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
