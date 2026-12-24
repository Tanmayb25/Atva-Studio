import type { Metadata } from "next";

import { PILLARS } from "@/data/pillars";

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
    title: `${pillar.name} | ATVA Studio`,
    description: `${pillar.line} ${pillar.services.map((s) => s.name).join(", ")}.`,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default function PillarPage() {
  return null;
}
