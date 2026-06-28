import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Sora } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

/**
 * Font pairing:
 * - Sora: geometric sans-serif for headings — distinctive, modern, slightly rounded
 * - Geist Sans: clean, neutral body text — excellent readability
 * - Geist Mono: code / technical labels
 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Zenthrova — Portfolio",
  description: "Personal portfolio website for Zenthrova",
};

import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <Navbar />
        {/* Top padding to offset the fixed navbar */}
        <div className="pt-16 md:pt-[72px] flex-1 flex flex-col">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
