import type { MetadataRoute } from "next";

import { caseStudies } from "@/data/caseStudies";
import { PILLARS } from "@/data/pillars";
import { SITE_URL } from "@/lib/site";

/** Left out: /ai-content, until its placeholder text is replaced. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...PILLARS.map((pillar) => `/services/${pillar.slug}`),
    "/clients",
    "/case-studies",
    ...caseStudies.filter((study) => !study.noindex).map((study) => `/case-studies/${study.slug}`),
    "/newsletter",
    "/book",
    "/privacy",
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
