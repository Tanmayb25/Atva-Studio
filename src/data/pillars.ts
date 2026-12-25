/** The four pillars shown on /services. Each one also has its own page at /services/[slug]. */

type TextLink = { label: string; href: string };

export type PillarService = {
  name: string;
  description: string;
  /** Optional link under the description. */
  link?: TextLink;
};

export type Pillar = {
  /** Also names its pictures: public/services/[slug].jpg, -still.webp, -still-phone.webp and -relief.webp */
  slug: string;
  name: string;
  /** Tagline on the /services panels. */
  line: string;
  /** Opens the pillar's own page. */
  intro: string;
  /** Title and description for search results and link previews. */
  meta: { title: string; description: string };
  /** How strongly the ridges break up its picture at rest, 0 to 1. Busy pictures need less. */
  spread: number;
  services: PillarService[];
  /** Optional extra link shown beside Book a call. */
  more?: TextLink;
};

export const PILLARS: Pillar[] = [
  {
    slug: "strategy",
    name: "Strategy",
    line: "Strategy sets the direction.",
    intro: "Before you spend on marketing, we work out who buys, why they buy and what to say to them.",
    meta: {
      title: "Marketing Strategy & Consulting | ATVA Studio",
      description:
        "Customer research, 90-day campaign plans and marketing consulting for founder-led brands. Know who buys and why before you spend.",
    },
    spread: 0.85,
    more: { label: "See the BraceLab case study", href: "/case-studies/bracelab-marketing-audit-campaign-strategy" },
    services: [
      {
        name: "Market research & ICP definition",
        description:
          "We read your reviews, your competitors' ads and your own sales data. You get a clear picture of who buys, what stops them and the words they use.",
      },
      {
        name: "Campaign strategy & roadmapping",
        description:
          "A 90-day plan you can hold us to: which channel goes first, what each campaign has to prove, and when we scale it or stop it.",
      },
      {
        name: "Consulting",
        description:
          "Already have a team? We review the work and tell you what we'd change. For BraceLab, that meant an audit across email, SEO and social, with a 30-60-90 day plan.",
      },
    ],
  },
  {
    slug: "design",
    name: "Design",
    line: "Design makes it felt.",
    intro: "People judge your brand before they read a word. We design for that moment, then for the click after it.",
    meta: {
      title: "Branding, Web Design & Motion Graphics | ATVA Studio",
      description:
        "Brand identity, websites, motion graphics and 3D for founder-led brands, designed around the action you want people to take.",
    },
    spread: 0.3,
    more: {
      label: "See the Ruskin Chemipharm case study",
      href: "/case-studies/ruskin-chemipharm-pharma-website-branding",
    },
    services: [
      {
        name: "Branding & visual identity",
        description:
          "Logo, colour, type and the rules that hold them together. For Ruskin Chemipharm, one system runs across the website, brochure, business cards and trade show booth.",
      },
      {
        name: "Web design & development",
        description:
          "We design and build your site around one action: a sale, a quote or a call. For Helios Investments, we built a quiz that sorts leads before anyone picks up the phone.",
      },
      {
        name: "Motion graphics & 3D",
        description:
          "Product films, animated ads and 3D renders. Useful when the product isn't ready, the shoot costs too much or the idea can't be filmed.",
      },
    ],
  },
  {
    slug: "content",
    name: "Content",
    line: "Content carries the idea.",
    intro: "Good content sounds like you said it. We plan it, script it, shoot it and cut it.",
    meta: {
      title: "Video Editing, Social Media & Content | ATVA Studio",
      description:
        "Podcasts, reels, founder videos, copywriting, social media and blogs, planned and made in your brand's own voice.",
    },
    spread: 0.9,
    more: { label: "Where we stand on AI content", href: "/ai-content" },
    services: [
      {
        name: "Podcast production",
        description:
          "We film, edit and cut your podcast, then turn each episode into short clips for Reels, Shorts and LinkedIn.",
      },
      {
        name: "Video editing",
        description:
          "Reels, founder videos, ads and long-form edits. We start with the first three seconds, because that's where people leave.",
      },
      {
        name: "Copywriting & content strategy",
        description:
          "Website copy, ad copy, scripts and captions in your voice. If a line could sit on a competitor's site, we rewrite it.",
      },
      {
        name: "Social media",
        description:
          "We plan, design, write and post. Each month we look at what worked, drop what didn't and build the next plan from there.",
      },
      {
        name: "Blog & long-form content",
        description: "Articles that answer what your customers ask Google and ChatGPT, written from your experience.",
      },
    ],
  },
  {
    slug: "marketing",
    name: "Marketing",
    line: "Marketing makes the move.",
    intro: "We start small, read the numbers and put more money behind what sells.",
    meta: {
      title: "SEO, Paid Ads & Email Marketing Services | ATVA Studio",
      description:
        "Meta Ads, Google Ads, SEO, email and automation for D2C and founder-led brands. We start small, then scale what sells.",
    },
    spread: 0.7,
    more: { label: "See the Kianara case study", href: "/case-studies/kianara-meta-ads" },
    services: [
      {
        name: "SEO & SEM",
        description:
          "We fix what stops search engines from reading your site, build pages for the searches that bring buyers, and run search ads while rankings grow.",
      },
      {
        name: "Google Ads, Meta Ads & PPC",
        description:
          "We plan, launch and test the ads, and make the creative too. Kianara's first ads brought in 1,256 add to carts between 21 October and 23 December 2026.",
        link: { label: "Meta ads for D2C brands", href: "/meta-ads-agency-for-d2c-brands" },
      },
      {
        name: "Performance marketing",
        description:
          "Every campaign gets one job and one number to hit. We check tracking before we scale, because you can't improve a sale you can't see.",
        link: { label: "Performance marketing in Pune", href: "/performance-marketing-agency-pune" },
      },
      {
        name: "Email marketing",
        description:
          "Welcome, abandoned cart, repeat order and win-back emails, each written for where the customer is, not blasted to the whole list.",
      },
      {
        name: "Marketing automation",
        description:
          "Leads get a reply, carts get a reminder and your team gets an alert, without anyone doing it by hand.",
      },
    ],
  },
];
