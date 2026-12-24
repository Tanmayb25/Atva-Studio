/** The four pillars shown on /services. Each one also has its own page at /services/[slug]. */

export type PillarService = {
  name: string;
  /** Optional: services without one are listed by name only. */
  description?: string;
};

export type Pillar = {
  /** Also names its pictures: public/services/[slug].jpg, -still.webp, -still-phone.webp and -relief.webp */
  slug: string;
  name: string;
  line: string;
  /** How strongly the ridges break up its picture at rest, 0 to 1. Busy pictures need less. */
  spread: number;
  services: PillarService[];
  /** Optional extra link shown beside Book a call. */
  more?: { label: string; href: string };
};

export const PILLARS: Pillar[] = [
  {
    slug: "strategy",
    name: "Strategy",
    line: "Strategy sets the direction.",
    spread: 0.85,
    services: [
      { name: "Market research & ICP definition" },
      { name: "Campaign strategy & roadmapping" },
      { name: "Consulting" },
    ],
  },
  {
    slug: "design",
    name: "Design",
    line: "Design makes it felt.",
    spread: 0.3,
    services: [
      { name: "Branding & visual identity" },
      { name: "Web design & development" },
      { name: "Motion graphics & 3D" },
    ],
  },
  {
    slug: "content",
    name: "Content",
    line: "Content carries the idea.",
    spread: 0.9,
    more: { label: "Where we stand on AI content", href: "/ai-content" },
    services: [
      {
        name: "Podcast production",
        description:
          "From shoot to screen, we handle the full production process including filming, editing, clipping, and distribution so your podcast looks and sounds like it belongs at the top of the charts.",
      },
      { name: "Video editing" },
      { name: "Copywriting & content strategy" },
      { name: "Social media" },
      { name: "Blog & long-form content" },
    ],
  },
  {
    slug: "marketing",
    name: "Marketing",
    line: "Marketing makes the move.",
    spread: 0.7,
    services: [
      {
        name: "SEO & SEM",
        description:
          "Rank higher, get found faster. We optimise your website and run search campaigns that put your brand in front of the right people at the right time.",
      },
      {
        name: "Google Ads, Meta Ads & PPC",
        description:
          "From Google Search to Facebook and Instagram, we build and manage full-funnel ad campaigns across every major platform. Every keyword, bid, and audience optimised so your ad spend converts into real, measurable results.",
      },
      {
        name: "Performance marketing",
        description:
          "Data-driven campaigns optimised for real business outcomes: leads, sales, and measurable ROI. We track every rupee and optimise every campaign around results that matter.",
      },
      {
        name: "Email marketing",
        description:
          "Personalised email campaigns that land in inboxes and drive action. From welcome sequences to re-engagement flows, we turn your email list into a revenue channel.",
      },
      {
        name: "Marketing automation",
        description:
          "Stop doing manually what a system can do better. We build automated workflows that nurture leads, retain customers, and drive revenue, 24/7.",
      },
    ],
  },
];
