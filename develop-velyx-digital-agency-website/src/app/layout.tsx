import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { brand } from "@/lib/site-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} | Websites, SEO & GMB Ranking`,
    template: `%s | ${brand.name}`,
  },
  description:
    "Velyx Digital creates premium websites, SEO campaigns, Google Business Profile ranking systems, UI/UX, and digital growth funnels.",
  keywords: ["Velyx Digital", "website design", "SEO", "GMB ranking", "digital marketing agency", "Next.js websites"],
  icons: { icon: "/logo.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} min-h-screen bg-[#0a0a0a] font-sans text-neutral-100 antialiased`}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
