import Image from "next/image";
import Link from "next/link";

import ResultGraphic from "@/components/case-studies/ResultGraphic";
import type { CaseStudy } from "@/data/caseStudies";

/** Card linking to a case study page. Used by the Work section, the listing page and "More case studies". */
export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#dfd3be]/10 bg-[#0e0f0e] shadow-lg shadow-black/25 transition-all duration-300 hover:-translate-y-1 hover:border-[#e24826]/40 hover:shadow-xl hover:shadow-black/40"
    >
      <div className="relative aspect-video overflow-hidden bg-[#000100]">
        {study.graphic ? (
          <ResultGraphic
            graphic={study.graphic}
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
        ) : study.hero ? (
          <Image
            src={study.hero.src}
            alt={study.hero.alt}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1a1b1a] to-[#000100] p-6 text-center">
            <span className="text-2xl font-medium tracking-[-0.03em] text-[#dfd3be]/80">{study.name}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2 text-xs tracking-[0.08em] text-[#c7f003] uppercase">
          {study.category}
        </p>
        <h3 className="mb-2 text-lg font-semibold text-white transition-colors group-hover:text-[#e24826]">
          {study.name}
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-white/70">{study.summary}</p>
        <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-[#dfd3be]">
          Read case study
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-4 w-4 text-[#e24826] transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden
          >
            <path
              d="M3 8H13M13 8L9 4M13 8L9 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}
