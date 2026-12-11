import { Inter, Oswald, Playfair_Display } from "next/font/google";

const oswald = Oswald({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-oswald",
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

export const fontVariables = `${oswald.variable} ${playfair.variable} ${inter.variable}`;
