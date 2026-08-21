"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    question: "What kind of businesses do you work with?",
    answer:
      "We work with startups, D2C brands, and founder-led businesses across India and the US. If you're building something ambitious and need a team that treats your growth like their own — we're the right fit.",
  },
  {
    question: "What does the onboarding process look like?",
    answer:
      "We start with a discovery call to understand your business, goals, and budget. From there we build a plan that makes sense for where you are and where you want to go — and once we're aligned, we get to work. Simple, fast, no unnecessary back and forth.",
  },
  {
    question: "Do we own everything you build for us?",
    answer:
      "Absolutely. Every account, asset, file, and piece of content we create belongs to you. If we ever part ways, everything stays with you — no strings attached.",
  },
  {
    question: " How do you charge — is it a fixed price or retainer?",
    answer:
      "We work on monthly retainers for ongoing services and fixed project fees for one-time deliverables like branding or website design. Every engagement is scoped around your specific needs - book a discovery call and we'll tell you exactly what makes sense.",
  },
  {
    question: "There are hundreds of agencies out there. Why ATVA?",
    answer:
      "Most agencies sell you individual services that never talk to each other. We look at your brand as a whole — and build a strategy where every piece works together. You also get a founder-led team that's as invested in your growth as you are. No account managers passing messages. Just people who care.",
  },
  
];

/** Thin plus that rotates into an "x" when its FAQ item is open. */
function PlusIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      animate={{ rotate: open ? 45 : 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="h-5 w-5 shrink-0 text-[#c7f003] md:h-6 md:w-6"
    >
      <path
        d="M12 4V20M4 12H20"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 px-6 md:py-32">
      <div className="mx-auto w-full max-w-7xl">
        <div className="lg:flex lg:items-start lg:gap-16">
          {/* Left column — title + subtitle, ~30% on desktop */}
          <div className="mb-12 w-full shrink-0 lg:sticky lg:top-28 lg:mb-0 lg:w-[30%]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold leading-none tracking-tight text-white md:text-5xl">
                FAQs
              </h2>
              <p className="mt-5 text-lg leading-snug text-white md:text-xl">
                get answers to your vision{" "}
                <span className="font-semibold text-[#c7f003]">OR</span> our
                services
              </p>
            </motion.div>
          </div>

          {/* Right column — accordion */}
          <div className="min-w-0 flex-1">
            <div className="divide-y divide-white/15 border-t border-white/15">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#c7f003] md:py-7"
                    >
                      <span className="text-base font-semibold text-white transition-colors md:text-lg">
                        {faq.question}
                      </span>
                      <PlusIcon open={isOpen} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-10 text-sm leading-relaxed text-white/70 md:pb-7 md:text-base">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
