import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";

import CursorProvider from "@/components/cursor/CursorProvider";
import MetaPixel from "@/components/MetaPixel";
import { SITE_ICON_SRC } from "@/constants/brand";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

/** The one site font, in every weight from 100 to 900. Italics are left out because nothing uses them. */
const siteFont = Hanken_Grotesk({
  variable: "--font-site",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ATVA Studio | Marketing, Branding & Web Design Agency, Pune",
  description:
    "ATVA Studio is a founder-led marketing agency in Pune, working with brands in India and the US on ads, websites, branding, video and content.",
  // Link previews. Each page's own title and description are used; the picture is opengraph-image.jpg
  openGraph: { type: "website", siteName: "ATVA Studio" },
  twitter: { card: "summary_large_image" },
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
