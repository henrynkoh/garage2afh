import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Garage2AFH Systems Blueprint | AFH Conversion Systems for WA Property Owners & Contractors",
  description:
    "Download the free Garage2AFH Systems Blueprint PDF. Visual maps for zoning, licensing, garage-to-bedroom conversions, WABO/DSHS compliance, staffing, and AI automation for Washington State AFH owners and contractors.",
  keywords: [
    "AFH conversion",
    "garage to AFH",
    "Washington State AFH",
    "DSHS compliance",
    "WABO",
    "garage conversion",
    "senior care property",
    "Kent AFH",
    "Tumwater AFH",
  ],
  openGraph: {
    title: "Garage2AFH Systems Blueprint",
    description:
      "Free PDF guide for AFH & garage conversion owners who want more time, profit, and freedom.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
