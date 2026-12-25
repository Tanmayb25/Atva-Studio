import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd";
import { PILLARS } from "@/data/pillars";
import { breadcrumbs, service } from "@/lib/schema";

type PageProps = { params: Promise<{ pillar: string }> };

/** Only the four pillars exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return PILLARS.map((pillar) => ({ pillar: pillar.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { pillar: slug } = await params;
  const pillar = PILLARS.find((p) => p.slug === slug);
  if (!pillar) return {};
  return {
    ...pillar.meta,
    alternates: { canonical: `/services/${slug}` },
  };
}

/** SiteShell draws the page itself. This only describes its services to search engines. */
export default async function PillarPage({ params }: PageProps) {
  const { pillar: slug } = await params;
  const pillar = PILLARS.find((p) => p.slug === slug);
  if (!pillar) return null;
  const path = `/services/${slug}`;
  return (
    <JsonLd
      graph={[
        ...pillar.services.map(({ name, description }) => service(name, description, path)),
        breadcrumbs({ name: "Services", path: "/services" }, { name: pillar.name, path }),
      ]}
    />
  );
}
