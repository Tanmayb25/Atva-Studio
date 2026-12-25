"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import FAQ from "@/components/FAQ";
import BookForm from "@/components/site/BookForm";
import ClientBand from "@/components/site/ClientBand";
import Crowd from "@/components/site/Crowd";
import ContactLinks from "@/components/site/ContactLinks";
import { CtaButton } from "@/components/site/Cta";
import ScrollShade from "@/components/site/ScrollShade";
import { CONTENT_DELAY, EASE_OUT } from "@/components/site/motion";
import { CALL_STEPS, RESULTS, SOCIALS } from "@/data/booking";
import { TIERS } from "@/data/tiers";

const H2_CLASS = "text-3xl font-medium tracking-[-0.03em] md:text-5xl";
const SECTION_CLASS = "mx-auto max-w-7xl px-5 pt-24 md:px-10 md:pt-32";

const reveal = (order = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: EASE_OUT, delay: order * 0.08 },
});

/** `instant` shows the first screen at once: for visitors who land here, with no curtain to wait for. */
export default function BookView({ instant }: { instant: boolean }) {
  const rise = (order: number) => ({
    initial: instant ? (false as const) : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: EASE_OUT, delay: CONTENT_DELAY + order * 0.08 },
  });
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  return (
    <div ref={scrollerRef} className="absolute inset-0 overflow-y-auto overscroll-contain">
      <ScrollShade side="top" />

      {/* The crowd lights up as the form fills in */}
      <section className="relative overflow-hidden">
        <motion.div {...rise(3)} className="absolute inset-x-0 bottom-0 h-64 lg:h-[42%]">
          <Crowd
            lit={progress}
            className="h-full w-full [mask-image:linear-gradient(transparent,#000_35%,#000_75%,transparent)]"
          />
        </motion.div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pt-28 pb-64 md:px-10 md:pt-32 lg:pb-16 lg:min-h-[calc(100dvh-5.5rem)] lg:grid-cols-[1.2fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
          <div>
            <motion.h1
              {...rise(0)}
              className="text-[clamp(2.3rem,1.1rem+4vw,4.75rem)] leading-[1.04] font-medium tracking-[-0.045em]"
            >
              <span className="block">Your next customers</span>{" "}
              <span className="block">are out there.</span>{" "}
              <span className="block">Let&apos;s go get them.</span>
            </motion.h1>
            <motion.p {...rise(1)} className="mt-6 max-w-[42ch] text-lg leading-relaxed text-white/80">
              Book a free call with our founder-led team. It takes about 30 minutes. Tell us where
              you&apos;re stuck, and we&apos;ll tell you what we&apos;d do first.
            </motion.p>
          </div>
          <motion.div {...rise(2)} className="self-start lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <BookForm onProgress={setProgress} />
          </motion.div>
          {/* Under the text on desktop, after the form on phones */}
          <motion.div {...rise(3)} className="self-start">
            <p className="text-white/80">Prefer WhatsApp or email?</p>
            <ContactLinks className="mt-3" />
          </motion.div>
        </div>
      </section>

      <ClientBand belowFold />

      <section aria-labelledby="results" className={SECTION_CLASS}>
        <motion.h2 {...reveal()} id="results" className={H2_CLASS}>
          It all starts with a call.
        </motion.h2>
        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {RESULTS.map((result, i) => (
            <motion.li
              key={result.client}
              {...reveal(i)}
              className="relative flex aspect-[4/3] flex-col justify-end overflow-hidden p-6 md:aspect-[4/5]"
            >
              <Image
                src={result.image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover brightness-75"
                style={{ objectPosition: result.position }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/70 via-40% to-transparent" />
              <p className="relative text-6xl leading-none font-medium tracking-[-0.05em] lg:text-7xl">
                {result.value}
              </p>
              <p className="relative mt-3 max-w-[32ch] leading-snug text-white/85">{result.label}</p>
              <p className="relative mt-4 text-[13px] text-white/70">{result.client}</p>
            </motion.li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="on-the-call" className={SECTION_CLASS}>
        <motion.h2 {...reveal()} id="on-the-call" className={H2_CLASS}>
          What happens on the call
        </motion.h2>
        <ol className="mt-10 border-t border-white/15">
          {CALL_STEPS.map((item, i) => (
            <motion.li
              key={item.title}
              {...reveal(i)}
              className="grid gap-2 border-b border-white/15 py-7 md:grid-cols-2 md:gap-10 md:py-9"
            >
              <h3 className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">{item.title}</h3>
              <p className="max-w-[50ch] text-lg leading-relaxed text-white/75">{item.text}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="ways-to-work" className={SECTION_CLASS}>
        <motion.h2 {...reveal()} id="ways-to-work" className={H2_CLASS}>
          Three ways to work with us
        </motion.h2>
        <div className="mt-10 grid border-t border-white/15 md:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className="border-b border-white/15 py-8 md:border-b-0 md:px-8 md:not-first:border-l md:first:pl-0 md:last:pr-0"
            >
              <h3 className="text-2xl font-medium tracking-[-0.03em]">{tier.name}</h3>
              <p className="mt-2 text-white/75">{tier.tagline}</p>
              <p className="mt-5 text-[15px] leading-relaxed text-white/65">{tier.features.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <FAQ />

      <section className="relative overflow-hidden border-t border-white/12">
        <Crowd
          lit={1}
          className="absolute inset-x-0 bottom-0 h-56 w-full opacity-60 [mask-image:linear-gradient(transparent,#000_40%,#000_70%,transparent)] md:h-72"
        />
        <motion.div
          {...reveal()}
          className="relative mx-auto flex max-w-7xl flex-col items-center px-5 pt-24 pb-64 text-center md:px-10 md:pt-32 md:pb-80"
        >
          <h2 className="max-w-[16ch] text-[clamp(2.4rem,1.2rem+4vw,4.75rem)] leading-[1.02] font-medium tracking-[-0.045em] text-balance">
            Your audience won&apos;t build itself.
          </h2>
          <CtaButton
            type="button"
            label="Book a free call"
            className="mt-9"
            onClick={() =>
              scrollerRef.current?.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
            }
          />
          <ContactLinks className="mt-4 sm:justify-center" />
        </motion.div>
      </section>

      <footer className="mx-auto flex max-w-7xl items-center justify-between border-t border-white/15 px-5 pt-6 pb-8 text-[13px] text-white/65 md:px-10">
        <p>&copy; 2026 atva</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="transition-colors hover:text-white">
            Privacy
          </Link>
          {SOCIALS.map(({ name, href }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              {name}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
