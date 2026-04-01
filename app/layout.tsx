import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { FloatingContact } from "@/components/floating-contact";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { company } from "@/lib/data";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://darwoodbh.com"),
  title: {
    default: `${company.name} | Premium Furniture Manufacturing in Bahrain`,
    template: `%s | ${company.shortName}`,
  },
  description: company.description,
  keywords: [
    "furniture factory Bahrain",
    "custom furniture Bahrain",
    "wood joinery Bahrain",
    "luxury kitchens Bahrain",
    "wardrobes Bahrain",
    "doors manufacturer Bahrain",
  ],
  openGraph: {
    title: `${company.name} | Premium Furniture Manufacturing in Bahrain`,
    description: company.description,
    url: "https://darwoodbh.com",
    siteName: company.name,
    locale: "en_BH",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: `${company.name} brand preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} | Premium Furniture Manufacturing in Bahrain`,
    description: company.description,
    images: ["/opengraph-image.png"],
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${cormorant.variable} ${manrope.variable} bg-brand-cream font-body text-brand-ink antialiased`}>
        <SiteHeader />
        <main>{children}</main>
        <FloatingContact />
        <SiteFooter />
      </body>
    </html>
  );
}
