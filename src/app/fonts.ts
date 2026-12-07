import { Bricolage_Grotesque, Inter, Oswald } from "next/font/google";

// next/font downloads the files at build time and serves them from this site.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
});
// The printable resume keeps its original fonts.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", preload: false });
const oswald = Oswald({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-oswald",
  preload: false,
});

export const fontVariables = `${bricolage.variable} ${inter.variable} ${oswald.variable}`;
