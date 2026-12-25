import type { MetadataRoute } from "next";

import { caseStudies } from "@/data/caseStudies";
import { PILLARS } from "@/data/pillars";
import { SITE_URL } from "@/lib/site";

/** Each page with the day its content last changed. Update the date when you edit the page. */
const PAGES: [path: string, lastModified: string][] = [
  ["", "2026-12-25"],
  ["/services", "2026-12-25"],
  ...PILLARS.map(({ slug }): [string, string] => [`/services/${slug}`, "2026-12-25"]),
  ["/performance-marketing-agency-pune", "2026-12-25"],
  ["/meta-ads-agency-for-d2c-brands", "2026-12-25"],
  ["/clients", "2026-12-25"],
  ["/case-studies", "2026-12-25"],
  ...caseStudies
    .filter((study) => !study.noindex)
    .map((study): [string, string] => [`/case-studies/${study.slug}`, study.dateModified]),
  ["/newsletter", "2026-12-24"],
  ["/ai-content", "2026-12-25"],
  ["/book", "2026-12-25"],
  ["/privacy", "2026-12-23"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, lastModified]) => ({ url: `${SITE_URL}${path}`, lastModified }));
}
