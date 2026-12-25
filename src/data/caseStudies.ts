/**
 * Case study content. Each entry becomes its own page at
 * /case-studies/[slug] (see src/app/case-studies/[slug]/page.tsx) and a card
 * in the Work section + the /case-studies listing.
 *
 * Copy for the Kianara, Ice Cream and Ruskin Chemipharm studies comes
 * from the ATVA case study docs. The BraceLab and Brookhaven studies reuse the
 * text that previously lived in Work.tsx, unchanged.
 */

export type CaseStudyImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type CaseStudyBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "bullets"; items: { lead?: string; text: string }[] }
  | { type: "ordered"; items: string[] }
  | { type: "cards"; items: { title: string; text: string }[] }
  | { type: "image"; image: CaseStudyImage }
  | { type: "images"; images: CaseStudyImage[] }
  | { type: "link"; label: string; href: string }
  | { type: "note"; text: string }
  | { type: "funnel"; steps: { value: string; label: string }[]; caption: string };

/** A results picture drawn in HTML, so its numbers stay real text (see ResultGraphic). */
export type CaseStudyGraphic = { value: string; label: string; period: string; note: string };

export type CaseStudySection = {
  heading: string;
  blocks: CaseStudyBlock[];
};

export type CaseStudy = {
  slug: string;
  /** Short name used on cards and breadcrumbs. */
  name: string;
  category: string;
  tags: string[];
  /** The page's single H1. */
  h1: string;
  /** One-liner used on cards. */
  summary: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  hero?: CaseStudyImage;
  /** Shown in place of a hero photo. `hero` is then only the link preview: redo it if these numbers change. */
  graphic?: CaseStudyGraphic;
  stats: { value: string; label: string }[];
  info: { label: string; value: string; href?: string }[];
  sections: CaseStudySection[];
  ctaTitle: string;
  ctaText: string;
  /** Turns the closing title into a link, with one more text link under it. */
  ctaLinks?: { title: string; more: { label: string; href: string } };
  /** ISO date used in the Article schema. */
  datePublished: string;
  /** ISO date of the last real change to the content. Shown on the page and used in the sitemap. */
  dateModified: string;
  /** Names the founder who wrote it. */
  byline?: boolean;
  /** Keep the page out of search results until the missing numbers land. */
  noindex?: boolean;
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/**
 * Turns the older plain-text case study copy ("• " bullets, a short line above
 * a bullet group = sub-heading) into structured blocks, so the existing
 * Helios / BraceLab / Brookhaven text can be reused word for word.
 */
function parseRichText(text: string): CaseStudyBlock[] {
  const lines = text.split("\n").map((l) => l.trim());
  const blocks: CaseStudyBlock[] = [];
  let bullets: { lead?: string; text: string }[] = [];

  const flushBullets = () => {
    if (bullets.length) blocks.push({ type: "bullets", items: bullets });
    bullets = [];
  };

  lines.forEach((line, i) => {
    if (!line) {
      flushBullets();
      return;
    }
    if (line.startsWith("• ")) {
      const body = line.slice(2);
      const colon = body.indexOf(": ");
      if (colon > 0 && colon <= 40 && !body.slice(0, colon).includes(".")) {
        bullets.push({ lead: body.slice(0, colon + 1), text: body.slice(colon + 2) });
      } else {
        bullets.push({ text: body });
      }
      return;
    }
    flushBullets();
    const next = lines[i + 1] ?? "";
    if (next.startsWith("• ") && !line.endsWith(":")) {
      blocks.push({ type: "h3", text: line });
    } else {
      blocks.push({ type: "p", text: line });
    }
  });
  flushBullets();
  return blocks;
}

const KIANARA = "/case-studies/kianara-meta-ads";
const ICE_CREAM = "/case-studies/ice-cream-brand-pune-meta-ads";
const RUSKIN = "/case-studies/ruskin-chemipharm-pharma-website-branding";

const ADS_LINKS = {
  title: "/performance-marketing-agency-pune",
  more: { label: "Meta ads for D2C brands", href: "/meta-ads-agency-for-d2c-brands" },
};

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

export const caseStudies: CaseStudy[] = [
  /* ---------------------- Ruskin Chemipharm ---------------------- */
  {
    slug: "ruskin-chemipharm-pharma-website-branding",
    name: "Ruskin Chemipharm",
    category: "Website, Branding & Print",
    tags: ["Website Design", "Branding", "Print", "Trade Show", "B2B Pharma"],
    h1: "Ruskin Chemipharm: A Global Brand for a 40-Year-Old Pharma Sourcing Partner",
    summary:
      "A website, brochure, print kit and trade show banners for a pharma API sourcing partner, all speaking one brand language.",
    intro:
      "Ruskin Chemipharm has sourced pharmaceutical raw materials since 1984. From Mumbai, it connects audited manufacturers in China, Korea and India with formulation companies across 10+ countries. We built the brand system to match: a new website, sales collateral and a full trade show kit, all speaking the same language. One team, one brand, every touchpoint.",
    metaTitle: "Ruskin Chemipharm: Pharma Website & Branding | ATVA",
    metaDescription:
      "How ATVA built a website, brochure, booth banners and full print kit for Ruskin Chemipharm, a global pharma API sourcing partner since 1984.",
    ogTitle: "Ruskin Chemipharm x ATVA: Website, Branding & Print",
    hero: {
      src: `${RUSKIN}/cover.jpg`,
      alt: "Magenta pipette filling rows of glass vials in a laboratory",
      width: 1600,
      height: 1066,
    },
    stats: [
      { value: "7", label: "Brand deliverables, one visual system" },
      { value: "16", label: "Therapeutic categories on the site" },
      { value: "46+", label: "Registered products, each with a quote path" },
      { value: "10+", label: "Countries the brand now speaks to" },
    ],
    info: [
      { label: "Client", value: "Ruskin Chemipharm, Mumbai" },
      {
        label: "Industry",
        value: "Pharmaceutical APIs, intermediates and finished formulations (B2B)",
      },
      {
        label: "Audience",
        value: "Formulation manufacturers, distributors and suppliers in India and worldwide",
      },
      {
        label: "Services",
        value:
          "Website design and build, brochure, flyer, business cards, emailer, digital signatures, expo booth banners",
      },
      { label: "Live site", value: "ruskinchemipharm.in", href: "https://ruskinchemipharm.in" },
    ],
    sections: [
      {
        heading: "The challenge",
        blocks: [
          {
            type: "p",
            text: "Ruskin's buyers are procurement and regulatory teams at pharma companies. Before they request a quote, they want proof: audited suppliers, purity, regulatory paperwork and a track record.",
          },
          {
            type: "p",
            text: "With a stand at CPHI India 2026 on the calendar, they needed one brand that worked online, in print and on the expo floor.",
          },
        ],
      },
      {
        heading: "What we built",
        blocks: [
          { type: "h3", text: "1. A website built for B2B buyers" },
          {
            type: "p",
            text: "A clean, corporate site that answers a buyer's questions in the order they ask them:",
          },
          {
            type: "bullets",
            items: [
              {
                lead: "Trust first:",
                text: "40+ years in business, 35+ sourcing partners, 99.8% average purity and 500+ MT annual volume, right below the hero.",
              },
              {
                lead: "A clear API portfolio:",
                text: "16 therapeutic categories, from antibiotics and oncology to vitamins and probiotics, plus a dedicated page for finished formulations across human, nutraceutical and veterinary lines.",
              },
              {
                lead: "Compliance up front:",
                text: "cGMP, USDMF, EDQM CEP and CDSCO credentials, and a services section covering supplier audits, regulatory dossiers and batch COA checks.",
              },
              {
                lead: "Global reach, shown on a map:",
                text: "hubs across Korea, China, Indonesia, the UAE, Russia, Brazil and the USA.",
              },
              {
                lead: "Every page leads to a lead:",
                text: "Request Quote, Request Quote & COA and Book a Virtual Dossier Meeting, plus booth booking for upcoming expos.",
              },
            ],
          },
          { type: "h3", text: "2. Sales collateral" },
          {
            type: "p",
            text: "A four-fold brochure and a flyer that the sales team can hand over or send as a PDF. Both carry the same categories, credentials and look as the website, so a buyer meeting Ruskin offline sees the same brand they found online.",
          },
          {
            type: "image",
            image: {
              src: `${RUSKIN}/registered-products-flyer.png`,
              alt: "Ruskin Chemipharm registered products flyer designed by ATVA",
              width: 3456,
              height: 2304,
              caption: "Registered products flyer",
            },
          },
          {
            type: "images",
            images: [
              {
                src: `${RUSKIN}/products-ready-stock-flyer.png`,
                alt: "Ruskin Chemipharm ready stock product flyer",
                width: 3456,
                height: 2304,
                caption: "Ready stock product flyer",
              },
              {
                src: `${RUSKIN}/products-export-flyer.png`,
                alt: "Ruskin Chemipharm export product flyer",
                width: 3456,
                height: 2304,
                caption: "Export product flyer",
              },
            ],
          },
          {
            type: "link",
            label: "View the four-fold brochure (PDF)",
            href: `${RUSKIN}/four-fold-brochure.pdf`,
          },
          { type: "h3", text: "3. Stationery and email" },
          {
            type: "p",
            text: "Business cards, email headers and an emailer template for outreach, and digital email signatures for the team. Small pieces, but they are what a buyer sees every day.",
          },
          {
            type: "image",
            image: {
              src: `${RUSKIN}/business-card.png`,
              alt: "Ruskin Chemipharm business card design",
              width: 1050,
              height: 600,
              caption: "Business card, front and back details",
            },
          },
          { type: "h3", text: "4. Trade show booth banners" },
          {
            type: "p",
            text: "Booth banners for Ruskin's stand at CPHI, the global pharma ingredients expo, designed to be read from across a busy hall: who Ruskin is, what they supply and why to stop by.",
          },
          {
            type: "image",
            image: {
              src: `${RUSKIN}/cphi-booth-invitation.jpeg`,
              alt: "Ruskin Chemipharm trade show booth and CPHI India 2026 invitation",
              width: 1024,
              height: 1280,
              caption: "CPHI India 2026 booth invitation, Hall 2, F33. Design by ATVA",
            },
          },
        ],
      },
      {
        heading: "The result",
        blocks: [
          {
            type: "p",
            text: "Ruskin now shows up the same way everywhere a buyer meets them: on Google, in their inbox, in a brochure on their desk and at the booth.",
          },
        ],
      },
    ],
    ctaTitle: "Need a website and brand that work as hard as your sales team?",
    ctaText:
      "We are a B2B website design and branding agency in India. We build websites, brochures and trade show kits for companies that sell to other businesses. Tell us what you need.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    byline: true,
  },

  /* ---------------------- Kianara ---------------------- */
  {
    slug: "kianara-meta-ads",
    name: "Kianara",
    category: "Performance Marketing",
    tags: ["Performance Marketing", "Meta Ads", "D2C Food", "Diwali 2026"],
    h1: "How Kianara Found Its First Paid Audience During Diwali",
    summary:
      "A first-ever Meta ads launch over Diwali: ₹65 blended CPM, 403 add to carts in the first month and 1,256 by 23 December.",
    intro:
      "Kianara, a Mumbai-based snack brand with no added sugar, had grown almost entirely on word of mouth. Diwali was the moment to reach people who had never heard of them. As their performance marketing agency, we launched the brand on Meta ads for the first time and turned the festive season into a warm audience of real hamper shoppers, at a blended CPM of ₹65.",
    metaTitle: "Kianara: Meta Ads Case Study | ATVA Studio",
    metaDescription:
      "How ATVA launched Kianara, a Mumbai snack brand with no added sugar, on Meta ads: ₹65 CPM in month one and 1,256 add to carts by 23 December 2026.",
    ogTitle: "Kianara x ATVA: Meta Ads Case Study",
    hero: {
      src: `${KIANARA}/kianara-1256-add-to-carts.jpg`,
      alt: "Meta ads results for Kianara: 1,256 add to carts, 21 October to 23 December 2026",
      width: 1200,
      height: 630,
    },
    graphic: {
      value: "1,256",
      label: "add to carts",
      period: "21 October to 23 December 2026",
      note: "First month: 2.25 lakh+ impressions, 403 add to carts, ₹65 CPM",
    },
    stats: [
      { value: "1,256", label: "Add to carts, 21 October to 23 December 2026" },
      { value: "403", label: "Add to carts in the first month" },
      { value: "2.25 lakh+", label: "Impressions in the first month" },
      { value: "₹65", label: "Blended CPM in the first month" },
      { value: "₹20", label: "Cost per add to cart, hamper campaign" },
    ],
    info: [
      { label: "Client", value: "Kianara, Mumbai" },
      { label: "Category", value: "No-added-sugar snacks and gifting hampers (D2C)" },
      { label: "Channels", value: "Facebook and Instagram (Meta ads)" },
      { label: "Timeline", value: "First month: 16 October to 14 November 2026. Campaigns ongoing." },
      { label: "Live site", value: "kianara.com", href: "https://kianara.com/" },
      {
        label: "Services",
        value:
          "Meta ads strategy, campaign setup, audience building, ad creative direction, reporting",
      },
    ],
    sections: [
      {
        heading: "The challenge",
        blocks: [
          {
            type: "p",
            text: "About 95% of the brand's sales came through word of mouth. There was no paid presence, no Pixel history and no audience on Meta to build from.",
          },
          {
            type: "p",
            text: "The goal was to sell Diwali hampers to new customers. That meant going live for the first time in the most expensive week of the year to advertise, when CPMs spike because every gifting brand in India is bidding for the same people.",
          },
        ],
      },
      {
        heading: "What we did",
        blocks: [
          {
            type: "p",
            text: "We set Month 1 up as a learning month. Each campaign had one clear objective, so we could read the CPM, CPC and cost per result of each one on its own.",
          },
          {
            type: "cards",
            items: [
              {
                title: "1. Brand intro and hampers (add to cart objective)",
                text: "A campaign built to introduce the brand and get shoppers to add a hamper to cart. This was the main signal of buying intent.",
              },
              {
                title: "2. Landing page view campaign to build an audience",
                text: "A low-cost top-of-funnel campaign to bring new people to the website. Every visitor joined a custom audience we can retarget later.",
              },
              {
                title: "3. Diwali sales campaigns",
                text: "Two sales-objective campaigns for the festive hampers, including an AI-made reel. This let us test a lower-cost creative format against the standard hamper ads.",
              },
            ],
          },
        ],
      },
      {
        heading: "The results",
        blocks: [
          {
            type: "p",
            text: "In the first month (16 October to 14 November 2026), the ads delivered over 2.25 lakh impressions at a blended CPM of ₹65, and brought in 7,064 landing page views and 403 add to carts.",
          },
          {
            type: "p",
            text: "The hamper campaign did the heavy lifting: 248 add to carts at ₹20 each. The traffic campaign had a different job. It brought 5,231 landing page views at ₹0.60 each and built the audience for retargeting.",
          },
          {
            type: "p",
            text: "We kept going after Diwali. By 23 December 2026, the account had reached 1,256 add to carts.",
          },
          {
            type: "p",
            text: "The traffic campaign was the most efficient part of the account, at about ₹20 CPM, roughly a third of the account average. It also built the largest retargeting pool.",
          },
          {
            type: "funnel",
            steps: [
              { value: "2.25 lakh+", label: "Impressions" },
              { value: "7,064", label: "Landing page views" },
              { value: "403", label: "Add to carts" },
            ],
            caption: "Whole account, 16 October to 14 November 2026. Bars are not to scale.",
          },
        ],
      },
      {
        heading: "What we learned",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "The demand is real.",
                text: "403 add to carts in the first month shows people want the product. The job now is turning that intent into orders.",
              },
              {
                title: "Tracking comes before scaling.",
                text: "During the audit we found the site had no order confirmation page for the Pixel to fire on, so Meta could not see which ad clicks became sales. Without that data, Meta's sales campaigns could not learn who the buyers were. Their CPM ran at ₹221 to ₹292, 3 to 4.5 times the account average, and CAC could not be measured at all.",
              },
              {
                title: "Cheap traffic is an asset, not the goal.",
                text: "Low-cost visits are valuable because they build an audience we can bring back with retargeting.",
              },
            ],
          },
          {
            type: "image",
            image: {
              src: `${KIANARA}/kianara-cpm-by-campaign.webp`,
              alt: "CPM by campaign, from ₹20 on the traffic campaign to ₹292 on the AI reel sales campaign",
              width: 3200,
              height: 1800,
            },
          },
        ],
      },
      {
        heading: "What's next",
        blocks: [
          { type: "p", text: "Month 1 told us where to put the money. Month 2 is built on that:" },
          {
            type: "ordered",
            items: [
              "Set up purchase tracking with the Meta Pixel and Conversions API, so every sale from ads is measured and CAC and ROAS can be read properly.",
              "Retarget people who added to cart and recent site visitors with a reason to finish the order.",
              "Move the messaging from Diwali to wedding favours, return gifts and New Year gifting.",
              "Simplify the account into three campaigns: prospecting (about 60% of spend), retargeting (about 30%) and testing (about 10%).",
              "Set a target CAC from product margins, then test everyday snacking packs so sales do not depend on festive seasons.",
            ],
          },
        ],
      },
    ],
    ctaTitle: "Looking for a performance marketing agency in Pune?",
    ctaText:
      "We help D2C brands find buyers on Meta, bring down CPM and CAC, and scale the ads that earn their place. Tell us about your brand and we will show you where to start.",
    ctaLinks: ADS_LINKS,
    datePublished: "2026-12-01",
    dateModified: "2026-12-25",
    byline: true,
  },

  /* ---------------------- Pune ice cream brand ---------------------- */
  {
    slug: "ice-cream-brand-pune-meta-ads",
    // The brand agreed to its results being public only if nothing here names or shows it
    name: "Pune Ice Cream Brand",
    category: "Performance Marketing",
    tags: ["Performance Marketing", "Meta Ads", "D2C Food", "Pune"],
    h1: "The Reel Got the Clicks. A Simpler Ad Got the Sales.",
    summary:
      "A young Pune ice cream brand needed online orders. We tested reels, offers and product ads, then put the most budget behind what sold.",
    intro:
      "A young Pune ice cream brand needed online orders. We tested reels, offers and product ads, then put the most budget behind what sold.",
    metaTitle: "Ice Cream Brand Meta Ads Case Study, Pune | ATVA Studio",
    metaDescription:
      "How ATVA cut cost per purchase by 25% for a Pune ice cream brand by judging Meta ads on sales, not clicks.",
    ogTitle: "Ice Cream Brand Meta Ads Case Study, Pune | ATVA Studio",
    hero: {
      src: `${ICE_CREAM}/25-percent-lower-cost-per-purchase.jpg`,
      alt: "Meta ads results for a Pune ice cream brand: 25% lower cost per purchase, October to December 2026",
      width: 1200,
      height: 630,
    },
    graphic: {
      value: "25%",
      label: "lower cost per purchase",
      period: "October to December 2026",
      note: "59% of purchases came from one product-led ad set",
    },
    stats: [
      { value: "25%", label: "Lower cost per purchase, October to December 2026" },
      { value: "59%", label: "Of purchases came from one product-led ad set" },
    ],
    info: [
      { label: "Client", value: "Pune-based ice cream brand (name kept private)" },
      { label: "Category", value: "Desserts (D2C, Shopify)" },
      { label: "Market", value: "Pune" },
      { label: "Channels", value: "Facebook and Instagram (Meta ads)" },
      {
        label: "Services",
        value: "Meta ads strategy, ad creative production, reels and scripting, reporting",
      },
    ],
    sections: [
      {
        heading: "The challenge",
        blocks: [
          {
            type: "p",
            text: "The brand had been selling for a few months, all in Pune. Its feed looked great, but the content spoke to a narrow audience and online sales were not steady. Many shoppers also dropped off at checkout.",
          },
        ],
      },
      {
        heading: "What we did",
        blocks: [
          {
            type: "p",
            text: "We ran separate ad sets for brand reels, sampler packs, limited-time offers and single products, almost all of them within Pune. We judged them on purchases, not clicks.",
          },
        ],
      },
      {
        heading: "The results",
        blocks: [
          {
            type: "p",
            text: "One brand reel had a click rate above 8% and drove 134 add to carts. It led to one purchase. A simpler, product-led ad set had a click rate near 2.4% and brought in 138 purchases, 59% of the total. It became the ad set we spent the most on. Across the account, cost per purchase fell 25% between October and December.",
          },
          {
            type: "note",
            text: "Source: Meta Ads Manager, 14 October to 24 December 2026. Purchases as attributed by Meta.",
          },
        ],
      },
      {
        heading: "What we learned",
        blocks: [
          {
            type: "cards",
            items: [
              {
                title: "A high click rate can hide a weak ad.",
                text: "Judge creative on what people buy.",
              },
              {
                title: "Checkout is the next lever.",
                text: "Ads can bring buyers to the cart, but delivery fees and the lack of offers were costing orders. Fixing that lowers CAC without spending more.",
              },
            ],
          },
        ],
      },
      {
        heading: "What's next",
        blocks: [
          {
            type: "ordered",
            items: [
              "Retarget site visitors and add to carts, and bring repeat buyers back through WhatsApp.",
              "Fix checkout drop-off with clearer delivery costs and offers.",
            ],
          },
        ],
      },
    ],
    ctaTitle: "Looking for a performance marketing agency in Pune?",
    ctaText:
      "We help local and D2C brands test before they scale, so every rupee of ad spend goes to the audiences that actually buy. Tell us about your brand and we will show you where to start.",
    ctaLinks: ADS_LINKS,
    datePublished: "2026-12-01",
    dateModified: "2026-12-25",
    byline: true,
  },

  /* ---------------------- Helios Investments ---------------------- */
  {
    slug: "helios-investments-brand-website",
    name: "Helios Investments",
    category: "Brand Website",
    tags: ["Website Design", "Lead Generation", "Financial Services"],
    h1: "Helios Investments: A Website That Sorts Leads Before the First Call",
    summary:
      "A website with a built-in assessment quiz for a mutual fund distributor in Pune. It brought 150+ qualified leads in its first quarter.",
    intro:
      "A website with a built-in assessment quiz for a mutual fund distributor in Pune. It brought 150+ qualified leads in its first quarter.",
    metaTitle: "Helios Investments Website Case Study | ATVA Studio",
    metaDescription:
      "How ATVA built a website with an assessment quiz and SIP calculator for Helios Investments, bringing 150+ qualified leads in the first quarter.",
    ogTitle: "Helios Investments Website Case Study | ATVA Studio",
    hero: {
      src: "/case-studies/helios-investments-brand-website/growth-chart.jpg",
      alt: "Trading screen with several investment growth lines climbing upwards",
      width: 1920,
      height: 1276,
    },
    stats: [{ value: "150+", label: "Qualified leads in the first quarter" }],
    info: [
      { label: "Client", value: "Helios Investments" },
      { label: "Category", value: "Brand Website" },
      { label: "Live site", value: "heliosinvestments.in", href: "https://heliosinvestments.in/" },
    ],
    sections: [
      {
        heading: "The challenge",
        blocks: parseRichText(`Helios Investments is an AMFI-registered mutual fund distributor in Pune. As a new firm, it needed a website that would build trust, show its expertise and qualify leads before a follow-up call. The firm required a comprehensive website that could:

• Qualify leads through an interactive financial assessment quiz
• Capture and organize client data for follow-up
• Demonstrate expertise through educational content
• Provide practical financial tools
• Build trust and credibility with potential clients`),
      },
      {
        heading: "The solution",
        blocks: [
          {
            type: "image",
            image: {
              src: "/work_helios.png",
              alt: "Helios Investments website designed by ATVA",
              width: 1893,
              height: 820,
              caption: "The Helios Investments homepage",
            },
          },
          ...parseRichText(`Developed a full-featured website with the following components:

Lead Generation & Qualification
• Interactive Financial Assessment Quiz: Custom questionnaire evaluating client needs, risk tolerance, and investment gaps
• Automated Data Capture: Quiz responses and contact information automatically stored in Google Sheets for admin review
• Lead Management System: Structured data pipeline enabling the team to efficiently follow up with qualified prospects

Content & Tools
• Educational Blog: Finance and investment articles written by firm owner to establish thought leadership
• SIP Calculator: Interactive tool for clients to calculate potential returns on systematic investment plans
• Service Pages: Detailed information about the firm's services

Trust Building
• Professional Homepage: Firm overview, team credentials, and client testimonials
• Process Transparency: Clear roadmap showing how the firm works with clients
• Responsive Design: Optimized experience across all devices

Technical Implementation
• Modern Tech Stack: Next.js with TypeScript for performance and maintainability
• Seamless Integration: Google Sheets API for efficient data management
• User Experience: Smooth interactions and intuitive navigation

The solution provides Helios Investments with a scalable platform to attract, qualify, and convert leads while establishing their expertise as a mutual fund distributor.`),
        ],
      },
      {
        heading: "The result",
        blocks: parseRichText(
          `The site brought in 150+ qualified leads in its first quarter. Quiz answers go straight into a sheet, so the team can see what a person needs before calling.`,
        ),
      },
    ],
    ctaTitle: "Want a website that qualifies leads for you?",
    ctaText:
      "We design and build websites that attract, qualify and convert. Tell us about your business and we will show you where to start.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-25",
    byline: true,
  },

  /* ---------------------- BraceLab ---------------------- */
  {
    slug: "bracelab-marketing-audit-campaign-strategy",
    name: "BraceLab",
    category: "Marketing Consulting",
    tags: ["Email Marketing", "SEO", "Social Media", "Marketing Strategy"],
    h1: "BraceLab: A Cross-Channel Marketing Audit and Campaign Strategy",
    summary:
      "Cross-channel marketing audit and campaign strategy for an orthopedic bracing brand.",
    intro:
      "Cross-channel marketing audit and campaign strategy for an orthopedic bracing brand.",
    metaTitle: "BraceLab: Marketing Audit & Campaign Strategy | ATVA",
    metaDescription:
      "How ATVA audited BraceLab's email, SEO and social presence and delivered a 30-60-90 day go-to-market plan for the Push med Foot Brace FP launch.",
    ogTitle: "BraceLab x ATVA: Marketing Audit & Campaign Strategy",
    hero: {
      src: "/case-studies/bracelab-marketing-audit-campaign-strategy/cover.jpg",
      alt: "Gymnast balancing on a wooden bar while wearing a BraceLab wrist brace",
      width: 1600,
      height: 1066,
    },
    stats: [],
    info: [
      { label: "Client", value: "BraceLab" },
      { label: "Category", value: "Marketing Consulting" },
      { label: "Live site", value: "bracelab.com", href: "https://www.bracelab.com/" },
    ],
    sections: [
      {
        heading: "The challenge",
        blocks: parseRichText(`BraceLab, a bracing and orthopedic support brand serving both B2C consumers and B2B medical professionals (podiatrists, PTs, athletic trainers), needed a marketing partner who could evaluate their existing digital foundation and build a scalable growth framework. The brand had underleveraged assets across three areas:

• Email Program: Running on an outdated platform (mid-migration to Dotdigital) with no clear lifecycle strategy for its B2B and B2C audiences.
• SEO Fundamentals: Left unaddressed (missing metadata, broken URL slugs, no search-intent-aligned content strategy).
• Social Presence: High post volume (~2,300 posts, 4,800+ followers) but low engagement, lacking any hook-driven content strategy.`),
      },
      {
        heading: "The solution",
        blocks: parseRichText(`Delivered a comprehensive audit and a go-to-market campaign plan structured around a 30-60-90 day GTM rollout:

Email Marketing
• Conducted a full Dotdigital flow, segmentation, and list health audit.
• Built separate B2B (Zoho CRM nurtures for clinicians) and B2C (post-purchase, re-engagement, upsell) lifecycle tracks.
• Designed and wrote a complete email campaign for the Push med Foot Brace FP launch with subject line A/B tests.

SEO Strategy
• Performed technical SEO audit via SEMrush identifying critical fixes (homepage title tag, broken slugs, redirect chains).
• Developed an on-page optimization plan covering schema markup, internal linking, and condition-page depth.
• Built keyword-mapped content calendar split by audience search intent, anchored by high-intent comparison blogs.

Social & Content Strategy
• Introduced visual-hook framework for Reels, backed by platform performance data.
• Built hook-led B2B carousel and B2C Reel concepts for the Push med Foot Brace FP launch.
• Audited organic assets and delivered specific creative fixes (voiceover, captions, real-life use visuals, clear CTA).

Measurement Framework
• Designed KPI structures across channels tied directly to sales pipeline and revenue outcomes.
• Delivered first-30-day execution checklist covering campaign launch, copy finalization, and tracking setup.`),
      },
      {
        heading: "The result",
        blocks: parseRichText(
          `Delivered a complete audit and cross-channel campaign package covering email, SEO, and social for BraceLab's Push med Foot Brace FP launch, giving the brand a structured, measurable path from clinician sample request through consumer purchase.`,
        ),
      },
    ],
    ctaTitle: "Need a marketing plan that covers every channel?",
    ctaText:
      "We audit what you have, find the gaps and build a plan your team can run. Tell us about your brand and we will show you where to start.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    byline: true,
  },

  /* ---------------------- Brookhaven Market ---------------------- */
  {
    slug: "brookhaven-market-full-funnel-growth-marketing",
    name: "Brookhaven Market",
    category: "Brand Growth",
    tags: ["Email Marketing", "Paid Media", "Social Media", "Retail"],
    h1: "Brookhaven Market: Full-Funnel Growth Marketing for a Multi-Location Grocer",
    summary:
      "Full-funnel growth marketing for a multi-location independent grocery retailer.",
    intro:
      "Full-funnel growth marketing for a multi-location independent grocery retailer.",
    metaTitle: "Brookhaven Market: Full-Funnel Growth Marketing | ATVA",
    metaDescription:
      "How ATVA ran email, paid media, social and creative for Brookhaven Market, lifting email open rates by 20% and click-through rates by 15%.",
    ogTitle: "Brookhaven Market x ATVA: Full-Funnel Growth Marketing",
    hero: {
      src: "/case-studies/brookhaven-market-full-funnel-growth-marketing/cover.jpg",
      alt: "Produce aisle at Brookhaven Market with branded paper shopping bags in front",
      width: 1600,
      height: 1066,
    },
    stats: [
      { value: "20%", label: "Increase in average email open rate" },
      { value: "15%", label: "Increase in email click-through rate" },
    ],
    info: [
      { label: "Client", value: "Brookhaven Market" },
      { label: "Category", value: "Brand Growth" },
      { label: "Live site", value: "brookhavenmarket.com", href: "https://brookhavenmarket.com/" },
    ],
    sections: [
      {
        heading: "The challenge",
        blocks: parseRichText(
          `Brookhaven Market needed a modern marketing function to strengthen its digital presence while supporting multiple store locations. The business required a centralized marketing lead to oversee digital marketing, creative production, website management, email marketing, paid advertising, and vendor coordination to drive customer acquisition and retention.`,
        ),
      },
      {
        heading: "The solution",
        blocks: parseRichText(`Led Brookhaven Market's end-to-end marketing efforts across both online and in-store customer touchpoints:

Growth Marketing & Campaign Management
• Planned and executed integrated marketing campaigns supporting weekly promotions, seasonal events, and community initiatives.
• Coordinated campaign execution across store managers and external vendors to ensure timely delivery across all channels.

Klaviyo Email Marketing
• Owned the Klaviyo email program from strategy to execution, launching promotional, newsletter, and lifecycle email campaigns.
• Improved customer segmentation and personalization using behavioral targeting and performed A/B testing on subject lines, CTAs, and layouts.
• Increased average open rates by 20% and click-through rates by 15%.

Paid Media & Social Media
• Planned, launched, and optimized Meta advertising campaigns promoting weekly specials and store events.
• Managed social media presence, producing photography, reels, graphics, and monthly content calendars using Adobe Creative Suite.

Website & E-commerce
• Managed the front end of the WordPress e-commerce website, publishing landing pages, homepage banners, and seasonal campaigns.

Creative Design & Print
• Designed in-store collateral (flyers, ads, banners, displays, shelf signage, menus) and ensured brand consistency across all digital and print touchpoints.

Operations & Vendor Management
• Standardized internal marketing resources via SharePoint and managed printer, media partner, and supplier relationships.`),
      },
      {
        heading: "The result",
        blocks: parseRichText(
          `Built and managed a scalable, full-funnel marketing operation. Over the course of the engagement, email open rates increased by 20%, click-through rates improved by 15%, campaign production became significantly more efficient through standardized workflows, and the company developed a repeatable marketing system capable of supporting ongoing customer acquisition, retention, and long-term growth.`,
        ),
      },
    ],
    ctaTitle: "Want a marketing function that runs end to end?",
    ctaText:
      "From email and paid media to creative and vendors, we run the whole funnel. Tell us about your business and we will show you where to start.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
