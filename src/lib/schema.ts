import { SITE_URL } from "@/lib/site";

/** ATVA's one identity in structured data. The home page describes it in full; other pages point to it. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "ATVA Studio",
  url: SITE_URL,
};

export const FOUNDER = {
  name: "Aayush Kothari",
  role: "co-founder of ATVA Studio",
  url: "https://www.linkedin.com/in/aayush-kothari-a48b141b6",
};

/** The trail from the home page. Paths are relative to the site, home is added for you. */
export function breadcrumbs(...trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...trail].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

export function service(name: string, description: string, path: string) {
  return { "@type": "Service", name, description, url: `${SITE_URL}${path}`, provider: ORGANIZATION };
}
