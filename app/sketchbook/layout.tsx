import type { Metadata } from "next";
import { Caveat, DM_Sans, Fraunces } from "next/font/google";
import "./sketchbook.css";

const display = Fraunces({
  variable: "--font-sb-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const body = DM_Sans({
  variable: "--font-sb-body",
  subsets: ["latin"],
});

const hand = Caveat({
  variable: "--font-sb-hand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nehal Gadhavi | Product, AI & a sketchbook (preview)",
  robots: "noindex",
};

export default function SketchbookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`sb-root ${display.variable} ${body.variable} ${hand.variable}`}
    >
      {children}
    </div>
  );
}
