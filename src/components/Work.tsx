"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import CaseStudyCard from "@/components/case-studies/CaseStudyCard";
import { caseStudies } from "@/data/caseStudies";

export default function Work() {
  return (
    <section id="work" className="pb-24">
      <div id="case-studies" className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs tracking-[0.08em] text-[#c7f003] uppercase">
              Case Studies
            </p>
            <h3 className="text-2xl font-medium tracking-[-0.03em] text-white md:text-3xl">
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
