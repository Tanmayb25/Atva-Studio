import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";

import CursorProvider from "@/components/cursor/CursorProvider";
import LoadingScreen from "@/components/LoadingScreen";
import { SITE_ICON_SRC } from "@/constants/brand";
// Next.js loads this global stylesheet at runtime; its side-effect import has no TypeScript declarations.
// @ts-expect-error -- CSS files are handled by Next.js.
import "./globals.css";

const neueMachina = localFont({
  src: [
    {
      path: "../../public/fonts/NeueMachina-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/NeueMachina-Medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/NeueMachina-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-neue-machina",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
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
        className={`${neueMachina.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <LoadingScreen />
        <CursorProvider>{children}</CursorProvider>
      </body>
    </html>
  );
}
