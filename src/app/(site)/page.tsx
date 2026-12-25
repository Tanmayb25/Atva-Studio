import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd";
import { SITE_LOGO_SRC } from "@/constants/brand";
import { CONTACT_EMAIL, SOCIALS } from "@/data/booking";
import { ORGANIZATION } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Tells Google and AI assistants who runs the site. */
const SCHEMA = {
  ...ORGANIZATION,
  logo: `${SITE_URL}${SITE_LOGO_SRC}`,
  email: CONTACT_EMAIL,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  sameAs: SOCIALS.map(({ href }) => href),
};

export default function HomePage() {
  return <JsonLd graph={[SCHEMA]} />;
}
