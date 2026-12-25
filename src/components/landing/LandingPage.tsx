import Link from "next/link";
import type { ReactNode } from "react";

import CaseStudyHeader from "@/components/case-studies/CaseStudyHeader";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { CtaLink } from "@/components/site/Cta";
import { breadcrumbs, service } from "@/lib/schema";

const TEXT = "text-base leading-relaxed text-white/75 md:text-lg";
const H2 = "text-2xl font-medium tracking-[-0.03em] text-balance md:text-4xl";

type LandingPageProps = {
  path: string;
  h1: string;
  intro: string;
  /** Named in the structured data as the service this page offers. */
  serviceName: string;
  closing: string;
  children: ReactNode;
};

/** A page for one search, in the case study layout. Everything is drawn on the server. */
export default function LandingPage({ path, h1, intro, serviceName, closing, children }: LandingPageProps) {
  return (
    <>
      <JsonLd graph={[service(serviceName, intro, path), breadcrumbs({ name: h1, path })]} />
      <CaseStudyHeader closeHref="/" />
      <main className="overflow-x-clip px-6 text-white">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="pt-10 text-sm text-white/60 md:pt-14">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white/80">
                {h1}
              </li>
            </ol>
          </nav>
          <h1 className="mt-8 max-w-4xl text-4xl leading-[1.08] font-medium tracking-[-0.035em] text-balance md:text-6xl">
            {h1}
          </h1>
          <p className={`mt-6 max-w-2xl ${TEXT}`}>{intro}</p>
          <CtaLink href="/book" label="Book a call" className="mt-8" />

          <div className="space-y-20 py-20 md:space-y-28 md:py-28">{children}</div>
        </div>

        <section className="border-t border-white/12 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <h2 className={`max-w-3xl ${H2}`}>{closing}</h2>
            <CtaLink href="/book" label="Book a call" className="mt-8" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className={`mb-8 max-w-3xl ${H2}`}>{title}</h2>
      {children}
    </section>
  );
}

export function Text({ children }: { children: ReactNode }) {
  return <p className={`max-w-3xl ${TEXT}`}>{children}</p>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-[#dfd3be] underline decoration-[#e24826] underline-offset-4 transition-colors hover:text-white"
    >
      {children}
    </Link>
  );
}

/** Name on the left, explanation on the right. Numbered when the order matters. */
export function Rows({ items, numbered = false }: { items: { name: string; text: string }[]; numbered?: boolean }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="border-t border-white/15">
      {items.map(({ name, text }, index) => (
        <li key={name} className="grid gap-2 border-b border-white/15 py-5 md:grid-cols-[1fr_2fr] md:gap-10 md:py-6">
          <h3 className="text-lg font-medium tracking-[-0.02em] md:text-xl">
            {numbered && <span className="mr-3 text-[#ff6a45]">{index + 1}</span>}
            {name}
          </h3>
          <p className={TEXT}>{text}</p>
        </li>
      ))}
    </List>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="max-w-3xl border-t border-white/15">
      {items.map((item) => (
        <li key={item} className={`border-b border-white/15 py-4 ${TEXT}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}
