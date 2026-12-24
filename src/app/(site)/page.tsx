import type { Metadata } from "next";

import { SITE_LOGO_SRC } from "@/constants/brand";
import { CONTACT_EMAIL } from "@/data/booking";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Tells Google and AI assistants who runs the site. Not shown on the page. */
const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ATVA Studio",
  url: SITE_URL,
  logo: `${SITE_URL}${SITE_LOGO_SRC}`,
  email: CONTACT_EMAIL,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  sameAs: ["https://www.instagram.com/atva.studio"],
};

export default function HomePage() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />;
}
