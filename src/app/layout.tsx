import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "REDI Economic Forum — Brussels",
  description:
    "The premier annual gathering for Roma economic inclusion, social equity, and sustainable prosperity in Europe. Organised by REDI — Roma Entrepreneurship Development Initiative.",
  keywords: [
    "Roma Economic Forum",
    "REDI",
    "Roma inclusion",
    "Roma entrepreneurship",
    "Brussels",
    "EU policy",
  ],
  authors: [{ name: "REDI NGO", url: "https://redi-ngo.eu" }],
  openGraph: {
    title: "REDI Economic Forum — Brussels",
    description:
      "Where policy meets enterprise — the premier gathering for Roma economic inclusion in Europe.",
    type: "website",
    locale: "en_EU",
  },
  twitter: {
    card: "summary_large_image",
    title: "REDI Economic Forum — Brussels",
    description:
      "Where policy meets enterprise — the premier gathering for Roma economic inclusion in Europe.",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "REF",
  },
};

export const viewport: Viewport = {
  themeColor: "#00BDC0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body style={{ fontFamily: "var(--font-inter, 'Inter', sans-serif)" }}>
        {children}
      </body>
    </html>
  );
}
