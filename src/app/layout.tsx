import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";

import CursorProvider from "@/components/cursor/CursorProvider";
import LoadingScreen from "@/components/LoadingScreen";
import { SITE_LOGO_SRC } from "@/constants/brand";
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
  title: "atva | Marketing, SEO, Web Design & AI Consulting Agency",
  description:
    "atva is a data-driven agency specializing in digital marketing, SEO, website design, Google Ads, Meta Ads, and AI-powered automation solutions.",
  icons: {
    icon: SITE_LOGO_SRC,
    shortcut: SITE_LOGO_SRC,
    apple: SITE_LOGO_SRC,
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
