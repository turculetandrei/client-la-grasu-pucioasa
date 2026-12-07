import type { Metadata, Viewport } from "next";
import { Alfa_Slab_One, Bricolage_Grotesque, Caveat } from "next/font/google";
import "./globals.css";

const alfa = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-alfa",
  // The headline is the LCP: paint it once, in the right face, instead of a fallback-then-swap repaint.
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
  display: "swap",
  preload: false, // only the headline face (Alfa) is preloaded: it's the LCP
});

const caveat = Caveat({
  subsets: ["latin", "latin-ext"],
  weight: ["700"],
  variable: "--font-caveat",
  display: "swap",
  preload: false, // annotations only, never the LCP
});

export const metadata: Metadata = {
  title: "La Grasu' Pucioasa — pizza cu marginea umplută. Sună: 0722 764 444",
  description:
    "Pizzeria La Grasu' din Pucioasa, între gară și autogară. Pizza de 750 de grame, marginea umplută cu cașcaval, livrare în Pucioasa. Comenzi la 0722 764 444, zilnic 10–22.",
};

export const viewport: Viewport = {
  themeColor: "#b3302a",
};

const cleanModeScript = `try{if(new URLSearchParams(location.search).has('curat'))document.documentElement.setAttribute('data-clean','')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro" className={`${alfa.variable} ${bricolage.variable} ${caveat.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: cleanModeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
