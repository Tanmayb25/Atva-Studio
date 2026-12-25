import type { Metadata } from "next";

import LandingPage, { Bullets, Rows, Section, Text, TextLink } from "@/components/landing/LandingPage";

const PATH = "/meta-ads-agency-for-d2c-brands";

export const metadata: Metadata = {
  title: "Meta Ads Agency for D2C Brands | ATVA Studio",
  description:
    "Meta ads for D2C brands in India and the US. See what we learned from real food brand accounts: which ads got clicks, and which ones got sales.",
  alternates: { canonical: PATH },
};

const CELL = "py-4 pr-3 align-top last:pr-0 md:py-5 md:pr-6";

export default function MetaAdsD2cPage() {
  return (
    <LandingPage
      path={PATH}
      h1="Meta Ads Agency for D2C Brands"
      intro="We plan, make and run Facebook and Instagram ads for D2C founders. Below is what we've seen in real accounts, including the ads that flopped."
      serviceName="Meta ads for D2C brands"
      closing="Send us your store. We'll tell you what we'd test first."
    >
      <Section title="A high click rate can hide a weak ad">
        <Text>
          In one ice cream brand&apos;s account, a reel beat the product ad on clicks and lost on sales.
        </Text>
        <table className="mt-8 w-full max-w-4xl border-t border-white/15 text-left tabular-nums">
          <thead className="text-[13px] text-white/65 md:text-sm">
            <tr className="border-b border-white/15">
              {["Ad set", "Click rate", "Add to carts", "Purchases"].map((heading) => (
                <th key={heading} scope="col" className={`${CELL} font-normal`}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-base md:text-xl">
            <tr className="border-b border-white/15">
              <th scope="row" className={`${CELL} font-medium`}>
                Brand reel
              </th>
              <td className={CELL}>8.6%</td>
              <td className={CELL}>134</td>
              <td className={CELL}>1</td>
            </tr>
            <tr className="border-b border-white/15">
              <th scope="row" className={`${CELL} font-medium`}>
                Product-led ad
              </th>
              <td className={CELL}>2.4%</td>
              <td className={CELL}>707</td>
              <td className={`${CELL} text-[#ff6a45]`}>138</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-4 max-w-3xl text-sm text-white/60">
          Source: Meta Ads Manager, 14 October to 24 December 2026. The product-led ad ran longer and on a bigger
          budget, so compare the pattern, not the totals.
        </p>
      </Section>

      <Section title="Give people a reason to click">
        <Text>
          In Kianara&apos;s first month, ads for a Diwali hamper brought add to carts at ₹20 each. An AI-made reel for
          the same season cost ₹69 each. Same brand, same first month, different reason to click.
        </Text>
        <p className="mt-5">
          <TextLink href="/case-studies/kianara-meta-ads">Read the Kianara case study</TextLink>
        </p>
      </Section>

      <Section title="Fix the checkout before you blame the ad">
        <Text>
          Ads can fill a cart. Delivery fees, slow pages and a missing offer can empty it. We look at the path from
          click to order before we ask for more budget.
        </Text>
      </Section>

      <Section title="What you get">
        <Bullets
          items={[
            "Meta campaign setup and management",
            "Reels, static ads and motion graphics made for the campaign",
            "Pixel and Conversions API checks",
            "Retargeting for visitors and abandoned carts",
            "A weekly check-in and a monthly review",
          ]}
        />
        <p className="mt-6">
          <TextLink href="/performance-marketing-agency-pune">Performance marketing in Pune</TextLink>
        </p>
      </Section>

      <Section title="Questions D2C founders ask us">
        <Rows
          items={[
            {
              name: "We've never run ads. Is that a problem?",
              text: "No. Kianara had no ad history when we started. Month one is for learning who buys.",
            },
            {
              name: "Can you use the content we already have?",
              text: "Yes, if it can sell. We'll tell you which pieces are worth testing and what to change.",
            },
            { name: "Do you work with Shopify stores?", text: "Yes." },
            {
              name: "Do you make the ads too?",
              text: "Yes. The team that writes and edits the ads also reads the results.",
            },
            {
              name: "Should we run Google Ads as well?",
              text: "If people already search for your product, yes. If they don't know it exists, start with Meta.",
            },
          ]}
        />
      </Section>
    </LandingPage>
  );
}
