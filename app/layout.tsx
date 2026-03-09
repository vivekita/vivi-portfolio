import type { Metadata } from "next";
import { Space_Grotesk, Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/motion/PageTransition";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Vivekita Banyal — Product Designer",
    template: "%s — Vivekita Banyal",
  },
  description:
    "Portfolio of Vivekita Banyal, Product Designer based in Bengaluru. Designing products people actually want to use.",
  openGraph: {
    title: "Vivekita Banyal — Product Designer",
    description:
      "Portfolio of Vivekita Banyal, Product Designer based in Bengaluru.",
    url: "https://vivekitabanyal.com",
    siteName: "Vivekita Banyal",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivekita Banyal — Product Designer",
    description:
      "Portfolio of Vivekita Banyal, Product Designer based in Bengaluru.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${beVietnamPro.variable} ${playfairDisplay.variable} antialiased bg-base text-ink`}
      >
        <Navbar />
        <PageTransition>
          <main>{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
