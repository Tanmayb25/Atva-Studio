export type PricingTier = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  bestFor: string;
};

export const TIERS: PricingTier[] = [
  {
    id: "project",
    name: "Project",
    tagline: "For brands that need one specific thing done right.",
    description:
      "We scope it, build it, and deliver it - clean and on time.",
    features: [
      "Website design & dev",
      "Brand Identity",
      "Campaign setup",
      "Creative assets",
    ],
    bestFor: "Best for brands starting out or solving one specific problem.",
  },
  {
    id: "retainer",
    name: "Retainer",
    tagline: "For brands that need a consistent team every month.",
    description:
      "We show up every month, execute consistently, and report everything - no surprises",
    features: [
      "Social Media",
      "Performance Marketing",
      "Content",
      "SEO",
      "Email Marketing",
    ],
    bestFor: "Best for growing brands ready to scale with accountability.",
  },
  {
    id: "partner",
    name: "Partner",
    tagline: "For brands playing the long game.",
    description:
      "We don't just execute - we become part of how your brand grows, thinks, and scales.",
    features: [
      "Full-funnel strategy",
      "Embedded team",
      "Consulting",
      "Monthly Reviews",
    ],
    bestFor: "Best for ambitious brands that want a team as invested as they are.",
  },
];
