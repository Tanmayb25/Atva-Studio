import type { Metadata } from "next";

import LandingPage, { Rows, Section, Text, TextLink } from "@/components/landing/LandingPage";

const PATH = "/performance-marketing-agency-pune";

export const metadata: Metadata = {
  title: "Performance Marketing Agency in Pune | ATVA Studio",
  description:
    "Founder-led performance marketing agency in Pune. Meta and Google ads, creative, tracking and reporting, judged on sales and leads, not reach.",
  alternates: { canonical: PATH },
};

export default function PerformanceMarketingPunePage() {
  return (
    <LandingPage
      path={PATH}
      h1="Performance Marketing Agency in Pune"
      intro="Meta and Google ads for founders who want sales, not screenshots of reach. ATVA is a founder-led team in Pune. The people on your first call are the people who run your account."
      serviceName="Performance marketing"
      closing="Tell us what you've tried. We'll tell you what we'd do first."
    >
      <Section title="What we handle">
        <Rows
          items={[
            {
              name: "Tracking",
              text: "We check that purchases and leads are being recorded before we scale a budget.",
            },
            { name: "Meta Ads", text: "Facebook and Instagram campaigns for sales, leads and retargeting." },
            { name: "Google Ads", text: "Search campaigns for people already looking for what you sell." },
            {
              name: "Ad creative",
              text: "Scripts, reels, motion graphics and static ads, made by the same team that reads the results.",
            },
            { name: "Landing pages", text: "If the page is losing the sale, we fix the page." },
          ]}
        />
        <p className="mt-6">
          <TextLink href="/meta-ads-agency-for-d2c-brands">Meta ads for D2C brands</TextLink>
        </p>
      </Section>

      <Section title="How the first 90 days work">
        <Rows
          numbered
          items={[
            {
              name: "Before launch",
              text: "We learn your margins, your customer and what you've tried. We fix tracking and agree on one number to judge the work by.",
            },
            {
              name: "Month one",
              text: "We test a few offers and creatives with a controlled budget. The goal is a clear answer on what sells.",
            },
            {
              name: "Month two",
              text: "We cut what didn't work, retarget the people who showed interest and put more behind the winners.",
            },
            {
              name: "Month three",
              text: "We scale what holds up and test the next idea beside it.",
            },
          ]}
        />
        <div className="mt-6">
          <Text>You get a weekly check-in and a monthly review.</Text>
        </div>
      </Section>

      <Section title="What this looks like in a real account">
        <ul className="grid gap-4 md:grid-cols-2">
          <li className="border border-[#dfd3be]/15 bg-[#0e0f0e] p-6 md:p-8">
            <h3 className="text-lg font-medium md:text-xl">Kianara, snacks, Mumbai</h3>
            <p className="mt-3 mb-5 leading-relaxed text-white/75">
              The brand&apos;s first ads brought in 1,256 add to carts between 21 October and 23 December 2026.
            </p>
            <TextLink href="/case-studies/kianara-meta-ads">Read the Kianara case study</TextLink>
          </li>
          <li className="border border-[#dfd3be]/15 bg-[#0e0f0e] p-6 md:p-8">
            <h3 className="text-lg font-medium md:text-xl">A Pune ice cream brand</h3>
            <p className="mt-3 mb-5 leading-relaxed text-white/75">
              Cost per purchase fell 25% between October and December 2026.
            </p>
            <TextLink href="/case-studies/ice-cream-brand-pune-meta-ads">Read the ice cream brand case study</TextLink>
          </li>
        </ul>
      </Section>

      <Section title="Who we work with">
        <Text>
          Founder-led brands in Pune, across India and in the US. We suit you if you want to talk to the people doing
          the work and you&apos;re ready to test before you scale. We&apos;re not the right fit if you need guaranteed
          sales numbers before the first ad runs.
        </Text>
      </Section>

      <Section title="Questions founders ask us">
        <Rows
          items={[
            {
              name: "How much does performance marketing cost?",
              text: "You pay us a management fee and pay Meta or Google for the ads. The fee depends on how many channels and creatives you need, so we quote after the first call.",
            },
            {
              name: "How much should I spend on ads?",
              text: "Enough to get a clear answer from each test. Two good ads on a small budget teach you more than ten ads sharing the same money.",
            },
            {
              name: "How long before I see results?",
              text: "Clicks and add to carts show up first. Sales take longer to judge, so treat month one as testing.",
            },
            {
              name: "Do you guarantee results?",
              text: "No. We can promise the work, the reporting and straight answers.",
            },
            {
              name: "Who owns the ad account?",
              text: "You do. If we part ways, the account, data and creatives stay with you.",
            },
          ]}
        />
      </Section>
    </LandingPage>
  );
}
