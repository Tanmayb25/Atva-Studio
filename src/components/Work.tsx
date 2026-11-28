"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import CaseStudyCard from "@/components/case-studies/CaseStudyCard";
import { caseStudies } from "@/data/caseStudies";

type Brand = {
  name: string;
  /** Path under /public to a logo image (e.g. "/logos/helios.svg"). Falls
   *  back to a styled text wordmark when omitted — swap this in once logo
   *  files are added for a brand. */
  logoSrc?: string;
  /** Set true for logos drawn in dark/neutral ink (designed to sit on a
   *  light background) — otherwise they nearly disappear against the
   *  marquee card's own dark background. Renders the logo on a small light
   *  backdrop chip instead of directly on the card. */
  darkLogo?: boolean;
};

/** Real, documented clients only — extend this list as logo files land. */
const TRUSTED_BRANDS: Brand[] = [
  { name: "Helios Investments", logoSrc: "/brand_icons/Helios-trimmed.png", darkLogo: true },
  { name: "BraceLab" },
  { name: "Brookhaven Market", logoSrc: "/brand_icons/Brookhaven.svg" },
  { name: "HD", logoSrc: "/brand_icons/HD.svg" },
  { name: "A'YUCO", logoSrc: "/brand_icons/aayucco-trimmed.png", darkLogo: true },
  { name: "bumzee", logoSrc: "/brand_icons/bumzee-trimmed.png" },
];

function BrandMark({ brand }: { brand: Brand }) {
  return (
    <div className="group/logo flex h-20 min-w-[180px] shrink-0 items-center justify-center rounded-2xl border border-[#dfd3be]/10 bg-[#1d2b37] px-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#e24826]/40 hover:bg-[#22323f] hover:shadow-lg hover:shadow-black/30 sm:min-w-[220px] sm:px-10">
      {brand.logoSrc ? (
        brand.darkLogo ? (
          <span className="flex items-center justify-center rounded-lg bg-[#dfd3be] px-4 py-2">
            <img src={brand.logoSrc} alt={brand.name} className="max-h-6 w-auto" />
          </span>
        ) : (
          <img src={brand.logoSrc} alt={brand.name} className="max-h-8 w-auto" />
        )
      ) : (
        <span className="text-lg font-bold tracking-tight whitespace-nowrap text-[#dfd3be]/50 transition-colors duration-300 group-hover/logo:text-white sm:text-xl">
          {brand.name}
        </span>
      )}
    </div>
  );
}

/** Infinite left-scrolling row of trusted-brand marks; pauses on hover. */
function BrandMarquee() {
  const track = [...TRUSTED_BRANDS, ...TRUSTED_BRANDS];
  return (
    <div className="group relative overflow-hidden">
      {/* edge fade so the loop point never looks like a hard cut */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#18242e] to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#18242e] to-transparent sm:w-32" />

      <div className="flex w-max animate-[marquee-left_26s_linear_infinite] gap-5 py-2 group-hover:[animation-play-state:paused]">
        {track.map((brand, i) => (
          <BrandMark key={`${brand.name}-${i}`} brand={brand} />
        ))}
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="overflow-hidden py-24">
      <div className="mx-auto mb-14 max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-white md:text-3xl lg:text-4xl">
            Built For Them. Ready For You.
          </h2>
          <p className="mx-auto max-w-2xl text-base text-white/70">
            Brands who&apos;ve trusted us to drive their growth
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <BrandMarquee />
      </motion.div>

      <div id="case-studies" className="mx-auto mt-20 max-w-6xl px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#c7f003] uppercase">
              Case Studies
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              The work, the numbers, the thinking
            </h3>
          </div>
          <Link
            href="/case-studies"
            className="text-sm text-[#dfd3be] underline decoration-[#e24826] underline-offset-4 transition-colors hover:text-white"
          >
            View all case studies
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            >
              <CaseStudyCard study={study} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
