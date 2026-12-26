import type { Metadata } from "next";
import { Caveat, DM_Sans, Fraunces } from "next/font/google";
import "./base.css";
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

const title = "Nehal Gadhavi | Product, AI & Data";
const description =
  "Forward Deployed Product Manager in Balzac, Alberta, bringing creative product thinking and practical AI together to solve everyday workflow problems.";

export const metadata: Metadata = {
  // Makes the share picture's address complete, as LinkedIn needs it.
  metadataBase: new URL("https://portfolio-nehal4.vercel.app"),
  title,
  description,
  authors: [{ name: "Nehal Gadhavi" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Nehal Gadhavi",
    locale: "en_CA",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div
          className={`sb-root ${display.variable} ${body.variable} ${hand.variable}`}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
