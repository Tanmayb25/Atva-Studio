import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";

import CursorProvider from "@/components/cursor/CursorProvider";
import MetaPixel from "@/components/MetaPixel";
import { SITE_ICON_SRC } from "@/constants/brand";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

/** The one site font, in every weight from 100 to 900. */
const siteFont = Hanken_Grotesk({
  variable: "--font-site",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "atva | Marketing · Branding · Creative · Web Design Agency",
  description:
    "atva is a Pune based agency specializing in Performance and Digital marketing covering SEO, website design, Google Ads, Meta Ads, and social media management. We help businesses grow their online presence and achieve their marketing goals.",
  icons: {
    icon: SITE_ICON_SRC,
    shortcut: SITE_ICON_SRC,
    apple: SITE_ICON_SRC,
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
        className={`${siteFont.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <CursorProvider>{children}</CursorProvider>
        <MetaPixel />
      </body>
    </html>
  );
}
