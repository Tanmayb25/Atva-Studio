/**
 * Case study content. Each entry becomes its own page at
 * /case-studies/[slug] (see src/app/case-studies/[slug]/page.tsx) and a card
 * in the Work section + the /case-studies listing.
 *
 * Copy for the Kianara, Ice Cream and Ruskin Chemipharm studies comes
 * from the ATVA case study docs. The Helios, BraceLab and Brookhaven studies
 * reuse the text that previously lived in Work.tsx, unchanged.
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
  | { type: "link"; label: string; href: string };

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
  stats: { value: string; label: string }[];
  info: { label: string; value: string; href?: string }[];
  sections: CaseStudySection[];
  ctaTitle: string;
  ctaText: string;
  /** ISO date used in the Article schema. */
  datePublished: string;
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

const SNACK = "/case-studies/sugar-free-snack-brand-meta-ads";
const ICE_CREAM = "/case-studies/ice-cream-brand-pune-meta-ads";
const RUSKIN = "/case-studies/ruskin-chemipharm-pharma-website-branding";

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
  },

  /* ---------------------- Kianara ---------------------- */
  {
    slug: "sugar-free-snack-brand-meta-ads",
    name: "Kianara",
    category: "Performance Marketing",
    tags: ["Performance Marketing", "Meta Ads", "D2C Food", "Diwali 2026"],
    h1: "How Kianara Found Its First Paid Audience During Diwali",
    summary:
      "A first-ever Meta ads launch over Diwali: ₹65 blended CPM, ₹0.60 per landing page view and 248 add to carts.",
    intro:
      "Kianara, a Mumbai-based snack brand with no added sugar, had grown almost entirely on word of mouth. Diwali was the moment to reach people who had never heard of them. As their performance marketing agency, we launched the brand on Meta ads for the first time and turned the festive season into a warm audience of real hamper shoppers, at a blended CPM of ₹65.",
    metaTitle: "Kianara: Meta Ads Case Study | ATVA Studio",
    metaDescription:
      "How ATVA launched Kianara, a Mumbai snack brand with no added sugar, on Meta ads over Diwali: ₹65 CPM, ₹0.60 per landing page view and 248 add to carts.",
    ogTitle: "Kianara x ATVA: Meta Ads Case Study",
    hero: {
      src: `${SNACK}/kianara-results-hero.webp`,
      alt: "Meta ads results for Kianara: 248 add to carts at ₹20 each",
      width: 2400,
      height: 1260,
    },
    stats: [
      { value: "2.25 lakh+", label: "Impressions in 30 days" },
      { value: "₹65", label: "Blended CPM" },
      { value: "5,231", label: "Landing page views" },
      { value: "₹0.60", label: "Cost per landing page view" },
      { value: "248 at ₹20", label: "Add to carts, cost per add to cart" },
    ],
    info: [
      { label: "Client", value: "Kianara, Mumbai" },
      { label: "Category", value: "No-added-sugar snacks and gifting hampers (D2C)" },
      { label: "Channels", value: "Facebook and Instagram (Meta ads)" },
      { label: "Timeline", value: "30 days, October to November 2026" },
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
            text: "In 30 days, the ads delivered over 2.25 lakh impressions at a blended CPM of ₹65, and drove 5,231 landing page views.",
          },
          {
            type: "p",
            text: "We optimised for landing page views rather than link clicks. A landing page view only counts when the site actually loads, so ₹0.60 per view is a stricter number than a typical CPC.",
          },
          {
            type: "p",
            text: "248 people added a hamper to their cart at ₹20 each. For a brand that had never advertised, that is a strong first response from a completely cold audience.",
          },
          {
            type: "p",
            text: "The traffic campaign was the most efficient part of the account, at about ₹20 CPM, roughly a third of the account average. It also built the largest retargeting pool.",
          },
          {
            type: "image",
            image: {
              src: `${SNACK}/kianara-meta-ads-funnel.webp`,
              alt: "Meta ads funnel from 2.25 lakh impressions to 248 add to carts in 30 days",
              width: 3200,
              height: 2000,
            },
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
                text: "248 add to carts from a cold audience shows people want the product. The job now is turning that intent into orders.",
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
              src: `${SNACK}/kianara-cpm-by-campaign.webp`,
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
              "Retarget the 248 add to carts and recent site visitors with a reason to finish the order.",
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
    datePublished: "2026-12-01",
  },

  /* ---------------------- Pune ice cream brand ---------------------- */
  {
    slug: "ice-cream-brand-pune-meta-ads",
    name: "Pune Ice Cream Brand",
    category: "Performance Marketing",
    tags: ["Performance Marketing", "Meta Ads", "Hyperlocal", "D2C Food", "Pune"],
    h1: "How a Pune Ice Cream Brand Used Test-First Meta Ads to Find Its Best Customers",
    summary:
      "Four audiences tested against three creative formats, with hyperlocal targeting in Pune, before a rupee of extra spend.",
    intro:
      "A young Pune ice cream brand had a great product: no added sugar, sweetened with monk fruit, made with A2 milk. What it did not have was steady online sales. As their performance marketing agency, we built a test-first Meta ads plan that found which audiences and creatives actually convert, before scaling spend.",
    metaTitle: "Pune Meta Ads Case Study: Ice Cream Brand | ATVA Studio",
    metaDescription:
      "How ATVA ran test-first Meta ads for a Pune no-added-sugar ice cream brand, with audience testing and hyperlocal targeting.",
    ogTitle: "Pune Meta Ads Case Study: Ice Cream Brand x ATVA",
    hero: {
      src: `${ICE_CREAM}/test-first-hero.webp`,
      alt: "Test-first Meta ads for a Pune no-added-sugar ice cream brand: 4 audiences by 3 creative formats",
      width: 2400,
      height: 1260,
    },
    stats: [{ value: "4 x 3", label: "Audiences tested against creative formats" }],
    info: [
      { label: "Client", value: "Pune-based no-added-sugar ice cream brand (name kept private)" },
      { label: "Category", value: "Clean-label desserts (D2C, Shopify)" },
      { label: "Market", value: "Pune only, hyperlocal targeting" },
      { label: "Channels", value: "Facebook and Instagram (Meta ads)" },
      {
        label: "Services",
        value: "Meta ads strategy, audience testing, ad creative production, reels and scripting, reporting",
      },
    ],
    sections: [
      {
        heading: "The challenge",
        blocks: [
          {
            type: "p",
            text: "The brand had only been selling for a few months, all in Pune. It already had a beautiful feed and a social media agency, but that content spoke to a narrow audience, and it was not turning into sales.",
          },
          {
            type: "p",
            text: "Two things stood in the way. Nobody knew which kind of customer would buy, and many shoppers were dropping off at checkout. Spending more on ads without answers would only have made those problems more expensive.",
          },
        ],
      },
      {
        heading: "What we did",
        blocks: [
          { type: "h3", text: "1. A test-first structure" },
          {
            type: "p",
            text: "We split Month 1 into small, controlled ad sets so every result could be traced to one variable. Four audience segments were tested against 2 to 3 creative concepts each:",
          },
          {
            type: "bullets",
            items: [
              { text: "Health-conscious and diabetic-friendly buyers" },
              { text: "Fitness and gym-goers" },
              { text: "Premium D2C dessert buyers" },
              { text: "Lookalike and interest-based audiences" },
            ],
          },
          {
            type: "image",
            image: {
              src: `${ICE_CREAM}/structured-testing-grid.webp`,
              alt: "Meta ads test grid of 4 audiences and 3 creative formats, one audience and one format per ad set",
              width: 3200,
              height: 2000,
            },
          },
          { type: "h3", text: "2. Hyperlocal targeting in Pune" },
          {
            type: "p",
            text: "Instead of targeting all of Pune, we focused spend on neighbourhoods with the right density and demographic, such as Koregaon Park, Kalyani Nagar, Baner, Balewadi and Aundh. Less wasted reach means a lower CPM where it counts.",
          },
          {
            type: "image",
            image: {
              src: `${ICE_CREAM}/hyperlocal-targeting-pune.webp`,
              alt: "Stylised map of the five Pune neighbourhoods targeted by the Meta ads",
              width: 3200,
              height: 2000,
              caption: "Stylised, not to scale",
            },
          },
          { type: "h3", text: "3. Ad creatives built to test, not to fill a calendar" },
          {
            type: "p",
            text: "Each creative answered a specific question about the hook, the format or the audience:",
          },
          {
            type: "bullets",
            items: [
              { text: "A challenge reel built on the brand's clean ingredient list" },
              { text: "A story-led reel about how word of the brand spread" },
              { text: "A benefits carousel: no added sugar, monk fruit, A2 milk, all-natural ingredients" },
              {
                text: "Festive cuts in English and Marathi, to compare broad reach against a hyperlocal emotional hook",
              },
            ],
          },
        ],
      },
      {
        // TODO(ak): Month 1 numbers (impressions, CTR, CPC, CPM, winning audience/format)
        // are still outstanding. Add a stat row + the winning combination here, then drop
        // `noindex` above.
        heading: "The results",
        blocks: [
          {
            type: "p",
            text: "Month 1 was built to answer questions. Every ad set carried one audience and one creative format, so CTR, CPC and CPM could be compared across all twelve combinations instead of guessed at.",
          },
          {
            type: "p",
            text: "Reading the grid cell by cell shows which audience and format earn their spend and which do not. That read-out sets up Month 2: budget moves to the winners, and about 10% stays on testing.",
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
              "Move budget toward the winning audience and creative combinations, instead of simply raising it.",
              "Keep about 10% of spend for ongoing tests so performance keeps improving.",
              "Retarget site visitors and add to carts, and bring repeat buyers back through WhatsApp.",
              "Fix checkout drop-off with clearer delivery costs and offers.",
              "Track CTR, CPC, CPM and ROAS by segment every month.",
            ],
          },
        ],
      },
    ],
    ctaTitle: "Looking for a performance marketing agency in Pune?",
    ctaText:
      "We help local and D2C brands test before they scale, so every rupee of ad spend goes to the audiences that actually buy. Tell us about your brand and we will show you where to start.",
    datePublished: "2026-12-01",
    noindex: true,
  },

  /* ---------------------- Helios Investments ---------------------- */
  {
    slug: "helios-investments-brand-website",
    name: "Helios Investments",
    category: "Brand Website",
    tags: ["Website Design", "Lead Generation", "Financial Services"],
    h1: "Helios Investments: A Lead-Generating Website for a New Financial Advisory Firm",
    summary: "Modern brand identity and website for investment firm.",
    intro: "Modern brand identity and website for investment firm.",
    metaTitle: "Helios Investments: Financial Advisory Website | ATVA",
    metaDescription:
      "How ATVA built a lead-qualifying website with a financial assessment quiz, SIP calculator and blog for Helios Investments, a new advisory firm.",
    ogTitle: "Helios Investments x ATVA: Brand Website",
    hero: {
      src: "/case-studies/helios-investments-brand-website/growth-chart.jpg",
      alt: "Trading screen with several investment growth lines climbing upwards",
      width: 1920,
      height: 1276,
    },
    stats: [
      { value: "150+", label: "Qualified leads in the first quarter" },
      { value: "65%", label: "Increase in client conversion rate" },
    ],
    info: [
      { label: "Client", value: "Helios Investments" },
      { label: "Category", value: "Brand Website" },
      { label: "Live site", value: "heliosinvestments.in", href: "https://heliosinvestments.in/" },
    ],
    sections: [
      {
        heading: "The challenge",
        blocks: parseRichText(`Helios Investments, a new financial advisory firm, needed a professional digital presence to attract and onboard clients for personal and small business portfolio management services. The firm required a comprehensive website that could:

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
• Lead Management System: Structured data pipeline enabling advisors to efficiently follow up with qualified prospects

Content & Tools
• Educational Blog: Finance and investment articles written by firm owner to establish thought leadership
• SIP Calculator: Interactive tool for clients to calculate potential returns on systematic investment plans
• Service Pages: Detailed information about portfolio management and advisory services

Trust Building
• Professional Homepage: Firm overview, team credentials, and client testimonials
• Process Transparency: Clear roadmap showing how the firm works with clients
• Responsive Design: Optimized experience across all devices

Technical Implementation
• Modern Tech Stack: Next.js with TypeScript for performance and maintainability
• Seamless Integration: Google Sheets API for efficient data management
• User Experience: Smooth interactions and intuitive navigation

The solution provides Helios Investments with a scalable platform to attract, qualify, and convert leads while establishing their expertise in the financial advisory space.`),
        ],
      },
      {
        heading: "The result",
        blocks: parseRichText(
          `Successfully launched a comprehensive digital platform that generated 150+ qualified leads in the first quarter. Client conversion rate increased by 65%.`,
        ),
      },
    ],
    ctaTitle: "Want a website that qualifies leads for you?",
    ctaText:
      "We design and build websites that attract, qualify and convert. Tell us about your business and we will show you where to start.",
    datePublished: "2026-12-01",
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
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
