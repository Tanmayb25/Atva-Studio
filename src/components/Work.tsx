"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

/**
 * Case studies are hidden for now — the section leads with the brand
 * marquee instead. The grid/modal below is left fully intact so it can be
 * switched back on without re-authoring any of the case-study copy.
 */
const SHOW_CASE_STUDIES = false;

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

interface Project {
  title: string;
  description: string;
  category: string;
  problem: string;
  solution: string;
  result: string;
  liveLink?: string;
  image?: string;
}

const projects: Project[] = [
  {
    title: "Helios Investment",
    description: "Modern brand identity and website for investment firm.",
    category: "Brand Website",
    problem: `Helios Investments, a new financial advisory firm, needed a professional digital presence to attract and onboard clients for personal and small business portfolio management services. The firm required a comprehensive website that could:

• Qualify leads through an interactive financial assessment quiz
• Capture and organize client data for follow-up
• Demonstrate expertise through educational content
• Provide practical financial tools
• Build trust and credibility with potential clients`,
    solution: `Developed a full-featured website with the following components:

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

The solution provides Helios Investments with a scalable platform to attract, qualify, and convert leads while establishing their expertise in the financial advisory space.`,
    result: `Successfully launched a comprehensive digital platform that generated 150+ qualified leads in the first quarter. Client conversion rate increased by 65%.`,
    image: "/work_helios.png",
    liveLink: "https://heliosinvestments.in/",
  },
  {
    title: "BraceLab",
    description: "Cross-channel marketing audit and campaign strategy for an orthopedic bracing brand.",
    category: "Marketing Consulting",
    problem: `BraceLab, a bracing and orthopedic support brand serving both B2C consumers and B2B medical professionals (podiatrists, PTs, athletic trainers), needed a marketing partner who could evaluate their existing digital foundation and build a scalable growth framework. The brand had underleveraged assets across three areas:

• Email Program: Running on an outdated platform (mid-migration to Dotdigital) with no clear lifecycle strategy for its B2B and B2C audiences.
• SEO Fundamentals: Left unaddressed (missing metadata, broken URL slugs, no search-intent-aligned content strategy).
• Social Presence: High post volume (~2,300 posts, 4,800+ followers) but low engagement, lacking any hook-driven content strategy.`,
    solution: `Delivered a comprehensive audit and a go-to-market campaign plan structured around a 30-60-90 day GTM rollout:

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
• Delivered first-30-day execution checklist covering campaign launch, copy finalization, and tracking setup.`,
    result: `Delivered a complete audit and cross-channel campaign package covering email, SEO, and social for BraceLab's Push med Foot Brace FP launch, giving the brand a structured, measurable path from clinician sample request through consumer purchase.`,
    image: "/work_bracelab.png",
    liveLink: "https://www.bracelab.com/"
  },
  {
    title: "Brookhaven Market",
    description: "Full-funnel growth marketing for a multi-location independent grocery retailer.",
    category: "Brand Growth",
    problem: `Brookhaven Market needed a modern marketing function to strengthen its digital presence while supporting multiple store locations. The business required a centralized marketing lead to oversee digital marketing, creative production, website management, email marketing, paid advertising, and vendor coordination to drive customer acquisition and retention.`,
    solution: `Led Brookhaven Market's end-to-end marketing efforts across both online and in-store customer touchpoints:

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
• Standardized internal marketing resources via SharePoint and managed printer, media partner, and supplier relationships.`,
    result: `Built and managed a scalable, full-funnel marketing operation. Over the course of the engagement, email open rates increased by 20%, click-through rates improved by 15%, campaign production became significantly more efficient through standardized workflows, and the company developed a repeatable marketing system capable of supporting ongoing customer acquisition, retention, and long-term growth.`,
    image: "/work_brookhaven.png",
    liveLink: "https://brookhavenmarket.com/",
  },
];

export default function Work() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <section id="work" className="overflow-hidden py-24">
        <div className="mx-auto mb-14 max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#c7f003] uppercase">
              Trusted By
            </p> */}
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

        {SHOW_CASE_STUDIES && (
          <div className="mx-auto mt-16 max-w-6xl px-6">
            {/* Manually scrollable carousel */}
            <div
              ref={scrollRef}
              className="scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent flex cursor-grab gap-6 overflow-x-auto justify-start pb-4 lg:justify-center"
              style={{ scrollBehavior: "smooth" }}
            >
              {projects.map((project, index) => (
                <motion.div
                  key={`${project.title}-${index}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="group w-80 flex-shrink-0 rounded-2xl bg-[#242424] p-7 shadow-lg shadow-black/25 transition-all duration-300 hover:shadow-xl hover:shadow-black/30"
                >
                  {/* Project image */}
                  <div className="mb-5 aspect-video overflow-hidden rounded-xl bg-[#1A1A1A] shadow-md shadow-black/20">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} Project`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <div className="text-4xl opacity-50">🖼️</div>
                      </div>
                    )}
                  </div>
                  <div className="mb-2 text-xs font-medium text-[#FF5733]">
                    {project.category}
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-white transition-colors group-hover:text-[#FF5733]">
                    {project.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-white/70">{project.description}</p>

                  {/* Explore button */}
                  <motion.button
                    onClick={() => setSelectedProject(project)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full rounded-xl bg-[#FF5733] py-3 text-sm font-semibold text-white shadow-md shadow-black/20 transition-all duration-300 hover:bg-[#FF5733]/90"
                  >
                    Explore Case Study
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Modal */}
      <AnimatePresence>
        {SHOW_CASE_STUDIES && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedProject(null)}
          >
            {/* Backdrop with blur */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

            {/* Modal content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#1A1A1A] shadow-2xl shadow-black/50"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all z-10"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Header */}
              <div className="p-8 pb-0">
                <div className="text-xs text-[#FF5733] font-medium mb-3 tracking-wider uppercase">
                  {selectedProject.category}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 tracking-tight">
                  {selectedProject.title}
                </h3>
                <p className="text-white/60 text-sm">
                  {selectedProject.description}
                  {selectedProject.liveLink && (
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-3 text-[#FF5733] hover:text-[#FF5733]/80 transition-colors"
                    >
                      <span>View Live Website</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </p>
              </div>

              {/* Content sections */}
              <div className="p-8 space-y-8">
                {/* Problem */}
                <div className="p-6 rounded-2xl bg-[#242424] shadow-lg shadow-black/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                      <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <h4 className="text-base font-semibold text-white">Problem</h4>
                  </div>
                  <p className="text-white/70 leading-relaxed whitespace-pre-line">{selectedProject.problem}</p>
                </div>

                {/* Solution */}
                <div className="p-6 rounded-2xl bg-[#242424] shadow-lg shadow-black/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <h4 className="text-base font-semibold text-white">Solution</h4>
                  </div>
                  <p className="text-white/70 leading-relaxed whitespace-pre-line">{selectedProject.solution}</p>
                </div>

                {/* Result */}
                <div className="p-6 rounded-2xl bg-[#242424] shadow-lg shadow-black/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FF5733]/10 flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#FF5733]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                    <h4 className="text-base font-semibold text-white">Result</h4>
                  </div>
                  <p className="text-white/70 leading-relaxed">{selectedProject.result}</p>

                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
