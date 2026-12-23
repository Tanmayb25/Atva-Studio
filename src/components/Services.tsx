"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";

/** Sans label: sticky heading + each card's title. */
const PILLAR_NAME_CLASS = " uppercase tracking-[0.2em]";

export default function Services() {
  const pillars = useMemo(
    () => [
      {
        id: "seo-sem",
        title: "SEO & SEM",
        subtitle: "Rank higher, get found faster. We optimise your website and run search campaigns that put your brand in front of the right people at the right time.",
        items: [
          
        ],
      },
      {
        id: "marketing-automation",
        title: "Marketing Automation",
        subtitle: "Stop doing manually what a system can do better. We build automated workflows that nurture leads, retain customers, and drive revenue - 24/7.",
        items: [
          
        ],
      },
      {
        id: "google-meta-ads-ppc",
        title: "Google Ads, Meta Ads & PPC",
        subtitle: "From Google Search to Facebook and Instagram — we build and manage full-funnel ad campaigns across every major platform. Every keyword, bid, and audience optimised so your ad spend converts into real, measurable results.",
        items: [
          
        ],
      },
      {
        id: "podcast-production",
        title: "Podcast Production",
        subtitle: "From shoot to screen - we handle the full production process including filming, editing, clipping, and distribution so your podcast looks and sounds like it belongs at the top of the charts.",
        items: [
          
        ],
      },
      {
        id: "performance-marketing",
        title: "Performance Marketing",
        subtitle: "Data-driven campaigns optimised for real business outcomes — leads, sales, and measurable ROI. We track every rupee and optimise every campaign around results that matter.",
        items: [
          
        ],
      },
      {
        id: "email-marketing",
        title: "Email Marketing",
        subtitle: "Personalised email campaigns that land in inboxes and drive action. From welcome sequences to re-engagement flows, we turn your email list into a revenue channel.",
        items: [
          
        ],
      },
    ],
    [],
  );

  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section id="services" className="relative py-24 px-6">
      <div className="mx-auto w-full max-w-7xl">
        <div className="lg:flex lg:items-start lg:gap-10">
          {/* Sticky heading — replaces the old side nav, same sticky offset/behavior.
              Below lg, heading and decorative creative sit side by side (flex row)
              since there's no sidebar column to stack them in; at lg+ they revert
              to the original stacked column. */}
          <div className="relative z-10 mb-10 w-full shrink-0 lg:sticky lg:top-28 lg:mb-0 lg:w-[300px]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="flex flex-row items-center justify-between gap-6 lg:block"
            >
              <h2 className="text-4xl font-medium tracking-[-0.03em] leading-[1.05] text-[#dfd3be] md:text-5xl">
                Our
                <br />
                Services
              </h2>

              {/* Decorative diagonal stripes */}
              <Image
                src="/ATVAcreative2-trimmed.png"
                alt=""
                aria-hidden
                width={1862}
                height={3045}
                className="h-20 w-auto shrink-0 sm:h-28 lg:mt-10 lg:h-40 xl:h-48"
              />
            </motion.div>
          </div>

          {/* Accordion cards */}
          <div className="min-w-0 flex-1 space-y-4">
            {pillars.map((p) => {
              const isOpen = openIds.has(p.id);
              return (
                <motion.div
                  key={p.id}
                  layout
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onClick={() => toggle(p.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(p.id);
                    }
                  }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5 }}
                  className={[
                    "cursor-pointer overflow-hidden rounded-2xl transition-colors duration-300",
                    isOpen ? "bg-[#e24826]" : "bg-[#dfd3be]",
                  ].join(" ")}
                >
                  <div className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8 md:py-6">
                    <span
                      className={[
                        PILLAR_NAME_CLASS,
                        "text-lg leading-none transition-colors duration-300 md:text-xl lg:text-2xl",
                        isOpen ? "text-[#000100]" : "text-[#e24826]",
                      ].join(" ")}
                    >
                      {p.title}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t-4 border-[#000100] px-6 pb-6 pt-5 md:px-8 md:pb-8">
                          <p className="text-sm leading-relaxed text-[#dfd3be] md:text-base">
                            {p.subtitle}
                          </p>
                          <div className="mt-5 space-y-3">
                            {p.items.map((item) => (
                              <div key={item} className="flex items-start gap-3">
                                <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#000100]" />
                                <p className="text-sm leading-relaxed text-[#dfd3be] md:text-base">
                                  {item}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
