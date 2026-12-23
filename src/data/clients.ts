/**
 * Clients page content (see src/components/site/ClientsView.tsx).
 *
 * Each client's photo fades in behind the list. Put new ones in `public/clients/`. A client
 * without an `image` shows a tinted glow and its name instead.
 */

export type ClientImage = {
  /** Path under /public. */
  src: string;
  /** CSS object-position, e.g. "50% 35%". Keeps the subject in frame. */
  position?: string;
  /** Brightness: 1 leaves the photo as it is. Lower it if the image makes the text hard to read. */
  brightness?: number;
};

export type Client = {
  name: string;
  /** What we did, shown in the pill. */
  work: string;
  /** What the client is, shown on the far right. */
  kind: string;
  /** Row links to this case study. Leave out if there isn't one. */
  caseStudySlug?: string;
  /** Glow color used while there is no image, as "r, g, b". */
  tint: string;
  image?: ClientImage;
};

export const CLIENTS: Client[] = [
  {
    name: "Helios Investments",
    work: "Brand website",
    kind: "Financial advisory",
    caseStudySlug: "helios-investments-brand-website",
    tint: "226, 72, 38",
    image: { src: "/case-studies/helios-investments-brand-website/growth-chart.jpg", brightness: 0.8 },
  },
  {
    name: "Kianara",
    work: "Performance marketing",
    kind: "Fruit snacks",
    caseStudySlug: "sugar-free-snack-brand-meta-ads",
    tint: "199, 40, 60",
    image: { src: "/clients/kianara-strawberry-rolls.jpg", position: "50% 55%", brightness: 0.6 },
  },
  {
    name: "Brookhaven Market",
    work: "Full-funnel marketing",
    kind: "Grocery retail",
    caseStudySlug: "brookhaven-market-full-funnel-growth-marketing",
    tint: "199, 240, 3",
    image: {
      src: "/case-studies/brookhaven-market-full-funnel-growth-marketing/cover.jpg",
      brightness: 0.6,
    },
  },
  {
    name: "Ruskin Chemipharm",
    work: "Website, branding + print",
    kind: "B2B pharma",
    caseStudySlug: "ruskin-chemipharm-pharma-website-branding",
    tint: "223, 211, 190",
    image: {
      src: "/case-studies/ruskin-chemipharm-pharma-website-branding/cover.jpg",
      brightness: 0.6,
    },
  },
];

/** Listed by name only, under the main list. */
export const MORE_CLIENTS = ["BraceLab", "HD", "A'YUCO", "bumzee"];
