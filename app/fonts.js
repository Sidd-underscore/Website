import { Iosevka_Charon, Jacquard_24, VT323 } from "next/font/google";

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

export const fontVariables = `${iosevka.variable} ${jacquard.variable} ${vt323.variable}`;
