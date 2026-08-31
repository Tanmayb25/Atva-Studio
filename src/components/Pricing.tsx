"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type PricingTier = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  bestFor: string;
};

const TIERS: PricingTier[] = [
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

function scrollToContact() {
  const el = document.querySelector("#contact");
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

/**
 * The full open-state content for one tier. Pulled out so the exact same
 * markup can be rendered twice: once (invisibly) inside the sizer that
 * measures how tall each tier's content naturally needs to be, and once in
 * the real, interactive card — guaranteeing the two always match.
 */
function PricingOpenPanelContent({ tier, index }: { tier: PricingTier; index: number }) {
  return (
    <div className="flex h-full w-full flex-col bg-[#18242e] px-6 py-8 md:px-10 md:py-10">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-2xl font-bold tracking-[0.08em] text-[#e24826] uppercase md:text-3xl">
          {tier.name}
        </h3>
        <span className="text-xs font-semibold tracking-[0.2em] text-[#dfd3be]/50">
          0{index + 1}
        </span>
      </div>
      <p className="mt-2 text-sm font-medium text-[#dfd3be] md:text-base">{tier.tagline}</p>

      <div className="mt-6 h-px w-full bg-[#dfd3be]/20" />

      <p className="mt-6 text-sm leading-relaxed text-[#dfd3be]/80 md:text-base">
        {tier.description}
      </p>

      <ul className="mt-6 space-y-3">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e24826]" />
            <span className="text-sm leading-relaxed text-[#dfd3be] md:text-base">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <p className="mb-4 text-xs tracking-[0.15em] text-[#dfd3be]/50 uppercase">
          {tier.bestFor}
        </p>
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            scrollToContact();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              scrollToContact();
            }
          }}
          className="group inline-flex items-stretch border border-[#dfd3be] text-sm text-white"
        >
          <span className="flex items-center px-6 py-3">Let&apos;s talk</span>
          <span className="flex items-center justify-center border-l border-[#dfd3be] px-4 text-[#e24826] transition-colors duration-200 group-hover:bg-[#e24826] group-hover:text-[#18242e]">
            →
          </span>
        </span>
      </div>
    </div>
  );
}

export default function Pricing() {
  const [openId, setOpenId] = useState<string>("partner");

  return (
    <section id="pricing" className="relative overflow-hidden px-6 py-24 md:py-32">
      {/* Subtle background glow, matches the treatment used across the page */}
      {/* <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute top-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-[#e24826]/5 blur-3xl" />
      </div> */}

      <div className="relative mx-auto w-full max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl md:mb-20"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#c7f003]">
            Every Engagement Is Built Around Your Brand.
          </p>
          <h2 className="text-3xl leading-tight font-bold tracking-tight text-white md:text-5xl">
            Not a Package.
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-[#dfd3be] md:text-base">
            We do not believe in one-size-fits-all pricing. We believe in one thing, your ROI.
          </p>
        </motion.div>

        {/* Stacked cards — height is driven by content, not a guessed vh
            value. The invisible sizer below renders every tier's full open
            panel, one per tier, all stacked in the same CSS grid cell (via
            [grid-area:1/1]) — so the (unrendered) grid row auto-sizes to
            whichever tier needs the most room. The real, interactive row is
            absolutely positioned on top of that sizer and inherits its
            height, so every card ends up exactly as tall as the tallest
            tier's content requires, at any viewport width — no fixed
            heights, no internal scrolling. */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative w-full"
        >
          {/* Invisible sizer */}
          <div aria-hidden className="invisible grid grid-cols-[100%]">
            {TIERS.map((simulatedOpenTier) => (
              <div
                key={simulatedOpenTier.id}
                className="flex w-full gap-[3px] [grid-area:1/1]"
              >
                {TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className={
                      tier.id === simulatedOpenTier.id
                        ? "flex-[7] min-w-[180px] sm:min-w-[260px]"
                        : "min-w-8 flex-1 sm:min-w-16 md:min-w-20"
                    }
                  >
                    {tier.id === simulatedOpenTier.id && (
                      <PricingOpenPanelContent tier={tier} index={TIERS.indexOf(tier)} />
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Real, interactive row — overlaid on the sizer, inheriting its height. */}
          <div className="absolute inset-0 flex w-full gap-[3px] overflow-hidden rounded-2xl bg-[#18242e]">
            {TIERS.map((tier, index) => {
              const isOpen = tier.id === openId;
              return (
                <motion.button
                  key={tier.id}
                  type="button"
                  layout
                  onClick={() => setOpenId(tier.id)}
                  aria-expanded={isOpen}
                  aria-label={`${tier.name} — ${isOpen ? "expanded" : "show details"}`}
                  transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
                  className={[
                    "relative h-full overflow-hidden text-left outline-none",
                    isOpen
                      ? "flex-[7] min-w-[180px] sm:min-w-[260px]"
                      : "min-w-8 flex-1 cursor-pointer sm:min-w-16 md:min-w-20",
                    "focus-visible:ring-2 focus-visible:ring-[#e24826] focus-visible:ring-offset-2 focus-visible:ring-offset-[#18242e]",
                  ].join(" ")}
                >
                  {/* Closed state — vertical spine label */}
                  <div
                    className={[
                      "absolute inset-0 flex flex-col items-center justify-between bg-gradient-to-b from-[#e2582f] via-[#e24826] to-[#c73a1c] py-8 transition-opacity duration-300",
                      isOpen ? "pointer-events-none opacity-0" : "opacity-100 hover:brightness-110",
                    ].join(" ")}
                  >
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#18242e]/60">
                      0{index + 1}
                    </span>
                    <span className="rotate-180 text-base font-bold tracking-[0.3em] whitespace-nowrap text-[#18242e] uppercase [writing-mode:vertical-rl] md:text-lg">
                      {tier.name}
                    </span>
                    <span aria-hidden className="text-lg leading-none text-[#18242e]/60">
                      +
                    </span>
                  </div>

                  {/* Open state — full content panel */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, delay: 0.15 }}
                        className="h-full w-full"
                      >
                        <PricingOpenPanelContent tier={tier} index={index} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
