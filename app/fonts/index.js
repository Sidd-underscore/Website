import { Iosevka_Charon, Jacquard_24, VT323 } from "next/font/google";
import localFont from "next/font/local";

const iosevka = Iosevka_Charon({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-iosevka",
  adjustFontFallback: false,
});

const iosevkaForLogo = Iosevka_Charon({
  weight: "700",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-iosevka-logo",
  adjustFontFallback: false,
});

const iosevkaForQuotes = Iosevka_Charon({
  weight: ["400", "500"],
  style: "italic",
  subsets: ["latin"],
  variable: "--font-iosevka-quotes",
  adjustFontFallback: false,
  preload: false,
});

const jacquard = Jacquard_24({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-jacquard",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

const iosevkaSymbols = localFont({
  src: [
    { path: "./symbols-regular.woff2", weight: "400" },
    { path: "./symbols-bold.woff2", weight: "700" },
  ],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+2197, U+25A1, U+25B4, U+25BA, U+25BC, U+25BE, U+25C4, U+261E, U+2726",
    },
  ],
  variable: "--font-symbols",
  adjustFontFallback: false,
});

export const fontVariables = [
  iosevka.variable,
  iosevkaForLogo.variable,
  iosevkaForQuotes.variable,
  iosevkaSymbols.variable,
  jacquard.variable,
  vt323.variable,
].join(" ");
