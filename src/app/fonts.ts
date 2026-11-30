import { Inter, Oswald } from "next/font/google";

// next/font downloads the files at build time and serves them from this site.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], weight: "700", variable: "--font-oswald" });

export const fontVariables = `${inter.variable} ${oswald.variable}`;
