"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on scope. A landing page typically takes 1-2 weeks, while comprehensive marketing campaigns may span 2-3 months. We'll provide a detailed timeline during our initial proposal.",
  },
  {
    question: "Do you require long-term contracts?",
    answer:
      "No. We operate on a flexible pay-as-you-go model. You can start, pause, or scale your engagement at any time. We believe in earning your business through results, not contracts.",
  },
  {
    question: "How do you measure success?",
    answer:
      "We focus on metrics that impact your bottom line: revenue, qualified leads, conversion rates, and ROI. We provide transparent reporting and regular strategy sessions to review performance.",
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
