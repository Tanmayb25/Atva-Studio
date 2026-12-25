import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import CaseStudyBlocks from "@/components/case-studies/CaseStudyBlocks";
import CaseStudyCard from "@/components/case-studies/CaseStudyCard";
import CaseStudyHeader from "@/components/case-studies/CaseStudyHeader";
import ResultGraphic from "@/components/case-studies/ResultGraphic";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { breadcrumbs, FOUNDER, ORGANIZATION } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const path = `/case-studies/${study.slug}`;
  return {
    title: study.metaTitle,
    description: study.metaDescription,
    alternates: { canonical: path },
    robots: study.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: "article",
      url: path,
      title: study.ogTitle,
      description: study.metaDescription,
      siteName: "ATVA Studio",
      images: study.hero ? [{ url: study.hero.src, alt: study.hero.alt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: study.ogTitle,
      description: study.metaDescription,
      images: study.hero ? [study.hero.src] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const url = `${SITE_URL}/case-studies/${study.slug}`;
  const others = caseStudies.filter((c) => c.slug !== study.slug).slice(0, 3);

  const schema = [
    {
      "@type": "Article",
      headline: study.h1,
      description: study.metaDescription,
      ...(study.hero ? { image: `${SITE_URL}${study.hero.src}` } : {}),
      datePublished: study.datePublished,
      dateModified: study.dateModified,
      mainEntityOfPage: url,
      author: study.byline
        ? { "@type": "Person", name: FOUNDER.name, url: FOUNDER.url, worksFor: ORGANIZATION }
        : ORGANIZATION,
      publisher: ORGANIZATION,
      about: study.category,
    },
    breadcrumbs(
      { name: "Case Studies", path: "/case-studies" },
      { name: study.name, path: `/case-studies/${study.slug}` },
    ),
  ];

  return (
    <>
      <JsonLd graph={schema} />
      <CaseStudyHeader />

      <main className="overflow-x-clip text-white">
        {/* Hero */}
        <section className="px-6 pt-10 pb-12 md:pt-14 md:pb-16">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/50">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/case-studies" className="transition-colors hover:text-white">
                    Case Studies
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-white/80">
                  {study.name}
                </li>
              </ol>
            </nav>

            <div
              className={
                study.hero
                  ? "grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14"
                  : "max-w-3xl"
              }
            >
              <div>
                <p className="mb-5 text-xs tracking-[0.08em] text-[#c7f003] uppercase">
                  {study.tags.join(" · ")}
                </p>
                <h1 className="text-3xl leading-tight font-medium tracking-[-0.03em] md:text-5xl">
                  {study.h1}
                </h1>
                {study.byline && (
                  <p className="mt-5 text-sm text-white/65">
                    <a
                      href={FOUNDER.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#e24826] underline-offset-4 transition-colors hover:text-white"
                    >
                      By {FOUNDER.name}, {FOUNDER.role}
                    </a>{" "}
                    <span className="mt-1 block">
                      Updated <time dateTime={study.dateModified}>{longDate(study.dateModified)}</time>
                    </span>
                  </p>
                )}
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                  {study.intro}
                </p>
              </div>

              {study.graphic ? (
                <ResultGraphic
                  graphic={study.graphic}
                  className="aspect-[1200/630] w-full overflow-hidden rounded-2xl border border-[#dfd3be]/15"
                />
              ) : study.hero && (
                <Image
                  src={study.hero.src}
                  alt={study.hero.alt}
                  width={study.hero.width}
                  height={study.hero.height}
                  sizes="(min-width: 1024px) 520px, 100vw"
                  priority
                  className="h-auto w-full rounded-2xl border border-[#dfd3be]/10 shadow-2xl shadow-black/40"
                />
              )}
            </div>
          </div>
        </section>

        {/* Stats + client info */}
        <section className="px-6 pb-16">
          <div className="mx-auto max-w-6xl space-y-8">
            {study.stats.length > 0 && (
              <dl className="grid grid-cols-2 gap-4 md:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
                {study.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#dfd3be]/10 bg-[#0e0f0e] p-5 md:p-6"
                  >
                    <dd className="text-3xl font-medium tracking-[-0.03em] text-[#e24826] md:text-4xl">
                      {stat.value}
                    </dd>
                    <dt className="mt-2 text-sm leading-snug text-white/70">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            )}

            <dl className="grid gap-x-8 gap-y-4 rounded-2xl bg-[#dfd3be] p-6 text-[#000100] sm:grid-cols-2 md:p-8">
              {study.info.map((row) => (
                <div key={row.label}>
                  <dt className="text-xs tracking-[0.08em] uppercase opacity-60">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium md:text-base">
                    {row.href ? (
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#e24826] underline-offset-4 transition-colors hover:text-[#e24826]"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Body sections */}
        {study.sections.map((section) => (
          <section key={section.heading} className="px-6 pb-16 md:pb-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="mb-8 text-2xl font-medium tracking-[-0.03em] md:text-4xl">
                {section.heading}
              </h2>
              <CaseStudyBlocks blocks={section.blocks} />
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="bg-[#000100] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl leading-tight font-medium tracking-[-0.03em] text-[#dfd3be] md:text-4xl">
              {study.ctaLinks ? (
                <Link
                  href={study.ctaLinks.title}
                  className="underline decoration-[#e24826] decoration-2 underline-offset-[0.2em] transition-colors hover:text-white"
                >
                  {study.ctaTitle}
                </Link>
              ) : (
                study.ctaTitle
              )}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#dfd3be]/75 md:text-lg">
              {study.ctaText}
            </p>
            <Link
              href="/book"
              className="mt-8 inline-flex items-center rounded-full bg-[#e24826] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#e24826]/85"
            >
              Book a call
            </Link>
            {study.ctaLinks && (
              <p className="mt-6">
                <Link
                  href={study.ctaLinks.more.href}
                  className="text-sm text-[#dfd3be] underline decoration-[#e24826] underline-offset-4 transition-colors hover:text-white"
                >
                  {study.ctaLinks.more.label}
                </Link>
              </p>
            )}
          </div>
        </section>

        {/* More case studies */}
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">More case studies</h2>
              <Link
                href="/case-studies"
                className="text-sm text-[#dfd3be] underline decoration-[#e24826] underline-offset-4 transition-colors hover:text-white"
              >
                View all
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <CaseStudyCard key={other.slug} study={other} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
