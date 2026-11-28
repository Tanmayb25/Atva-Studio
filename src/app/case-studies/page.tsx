import type { Metadata } from "next";
import Link from "next/link";

import CaseStudyCard from "@/components/case-studies/CaseStudyCard";
import CaseStudyHeader from "@/components/case-studies/CaseStudyHeader";
import Footer from "@/components/Footer";
import { caseStudies } from "@/data/caseStudies";

export const metadata: Metadata = {
  metadataBase: new URL("https://atvastudio.com"),
  title: "Case Studies | ATVA Studio",
  description:
    "Websites, branding, print and performance marketing work from ATVA Studio, with the numbers and the thinking behind each project.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudyHeader />
      <main className="px-6 py-14 text-white md:py-20">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/50">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white/80">
                Case Studies
              </li>
            </ol>
          </nav>

          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#c7f003] uppercase">
            Our Work
          </p>
          <h1 className="max-w-3xl text-3xl leading-tight font-bold tracking-tight md:text-5xl">
            Case studies
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            Real projects, real numbers and the thinking behind them.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
