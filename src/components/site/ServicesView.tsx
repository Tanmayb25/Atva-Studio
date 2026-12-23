"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";

import { CtaLink } from "@/components/site/Cta";
import LenticularStage from "@/components/site/LenticularStage";
import { CONTENT_DELAY, CURTAIN_EASE, EASE_OUT } from "@/components/site/motion";
import { PILLARS, type Pillar } from "@/data/pillars";
import { cn } from "@/lib/utils";

const EASE = "ease-[cubic-bezier(0.2,0.7,0.1,1)] motion-reduce:transition-none";

function number(index: number) {
  return `${String(index + 1).padStart(2, "0")} / ${String(PILLARS.length).padStart(2, "0")}`;
}

/** Full list of services for one pillar, laid over its own panel. */
function PillarDetail({ pillar, index }: { pillar: Pillar; index: number }) {
  const next = PILLARS[(index + 1) % PILLARS.length];
  const rise = (order: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: EASE_OUT, delay: 0.45 + order * 0.07 },
  });

  return (
    <motion.div
      className="absolute inset-0 z-10 overflow-y-auto overscroll-contain"
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
    >
      <div className="grid min-h-full gap-12 px-5 pt-28 pb-32 md:grid-cols-2 md:gap-16 md:px-10 md:pt-36 md:pb-16">
        <div className="self-start md:sticky md:top-36">
          <motion.div {...rise(0)}>
            <Link
              href="/services"
              className="text-[13px] text-white/70 transition-colors hover:text-white"
            >
              &larr; All services
            </Link>
          </motion.div>
          <motion.p {...rise(1)} className="mt-10 text-[13px] text-[#ff6a45]">
            {number(index)}
          </motion.p>
          <motion.h1
            {...rise(2)}
            className="mt-3 text-[clamp(3rem,1rem+6vw,6.5rem)] leading-none font-medium tracking-[-0.045em]"
          >
            {pillar.name}
          </motion.h1>
          <motion.p {...rise(3)} className="mt-5 text-lg text-white/75 md:text-xl">
            {pillar.line}
          </motion.p>
          <motion.div {...rise(4)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CtaLink href="/book" label="Book a call" />
            {pillar.more && (
              <Link
                href={pillar.more.href}
                className="text-[13px] text-white/70 transition-colors hover:text-white"
              >
                {pillar.more.label} &rarr;
              </Link>
            )}
          </motion.div>
        </div>

        <div className="self-end">
          <ul className="border-t border-white/20">
          {pillar.services.map((service, order) => (
            <motion.li key={service.name} {...rise(3 + order)} className="border-b border-white/20 py-5 md:py-6">
              <h2 className="text-[clamp(1.4rem,1rem+1.2vw,2.1rem)] leading-tight font-medium tracking-[-0.03em]">
                {service.name}
              </h2>
              {service.description && (
                <p className="mt-2.5 max-w-[58ch] text-[15px] leading-relaxed text-white/75">
                  {service.description}
                </p>
              )}
            </motion.li>
          ))}
          </ul>
          <motion.div {...rise(4 + pillar.services.length)}>
            <Link
              href={`/services/${next.slug}`}
              className="group mt-8 flex items-center justify-between gap-6 text-white/75 transition-colors hover:text-white"
            >
              <span>
                <span className="block text-sm">Next: {next.name}</span>
                <span className="mt-1 block text-lg font-medium tracking-[-0.02em] text-[#c7f003] md:text-xl">
                  {next.line}
                </span>
              </span>
              <span aria-hidden className="text-2xl transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Four tall panels. Pointing at one widens it and brings its picture into focus; choosing
 * it opens the full list. On phones they stack. Pictures live in public/services: a still and a
 * sheet of angles per pillar (see LenticularStage).
 */
export default function ServicesView({ openSlug }: { openSlug?: string }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const frames = useRef<(HTMLElement | null)[]>([]);
  const [failed, setFailed] = useState(false);
  const showStills = useCallback(() => setFailed(true), []);
  // Plain pictures replace the moving ones for reduced motion, or where WebGL is missing
  const plain = useReducedMotion() || failed;
  const openIndex = PILLARS.findIndex((pillar) => pillar.slug === openSlug);
  const isOpen = openIndex !== -1;

  return (
    <div className="absolute inset-0">
      <h1 className="sr-only">Services</h1>
      {!plain && (
        <LenticularStage
          frames={frames}
          hovered={hovered}
          open={openIndex}
          onUnavailable={showStills}
        />
      )}
      <div
        className={cn(
          "flex h-full flex-col md:flex-row",
          !isOpen && "pt-20 pb-24 md:py-0",
        )}
        onPointerLeave={() => setHovered(null)}
      >
        {PILLARS.map((pillar, index) => {
          const isThis = openIndex === index;
          const lit = isThis || (!isOpen && hovered === index);
          const dimmed = !isOpen && hovered !== null && !lit;

          return (
            <motion.section
              key={pillar.slug}
              aria-label={pillar.name}
              className={cn(
                "relative min-h-0 min-w-0 basis-0 overflow-hidden border-white/15 transition-[flex-grow] duration-[900ms]",
                EASE,
                index > 0 && !isOpen && "border-t md:border-t-0 md:border-l",
              )}
              style={{ flexGrow: isOpen ? (isThis ? 1 : 0.0001) : lit ? 1.9 : 1 }}
              initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 0.95, ease: CURTAIN_EASE, delay: CONTENT_DELAY - 0.15 + index * 0.1 }}
              // Move, not enter: a panel can also slide under a pointer that is already there
              onPointerMove={(event) => {
                if (event.pointerType === "mouse") setHovered(index);
              }}
            >
              {/* Where this pillar's picture goes: LenticularStage draws here, behind the text */}
              <div
                ref={(node) => {
                  frames.current[index] = node;
                }}
                className={cn(
                  "absolute inset-y-0 right-0",
                  isThis ? "left-0 md:right-1/2" : "left-[34%] md:left-0",
                )}
              >
                {plain && (
                  <Image
                    src={`/services/${pillar.slug}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className={cn(
                      "object-cover object-[50%_34%] transition-[filter] duration-500",
                      isThis ? "brightness-[0.3] md:brightness-[0.6]" : dimmed ? "brightness-[0.4]" : lit ? "" : "brightness-[0.8]",
                    )}
                  />
                )}
              </div>
              <div className="absolute inset-0 md:bg-[linear-gradient(rgba(0,1,0,0.5),transparent_18%,transparent_42%,rgba(0,1,0,0.82)_74%,rgba(0,1,0,0.95))]" />

              <Link
                href={`/services/${pillar.slug}`}
                tabIndex={isOpen ? -1 : undefined}
                aria-hidden={isOpen}
                onFocus={() => setHovered(index)}
                onBlur={() => setHovered(null)}
                className={cn(
                  "absolute inset-0 flex flex-col justify-center p-5 transition-opacity duration-300 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white md:justify-end md:p-8 md:pb-[15vh]",
                  isOpen && "pointer-events-none opacity-0",
                )}
              >
                <span className={cn("text-sm transition-[color,translate] duration-500", lit ? "text-[#ff6a45] md:-translate-y-3" : "text-white/70")}>
                  {number(index)}
                </span>
                <span
                  className={cn(
                    "mt-2 origin-bottom-left text-[2.6rem] leading-none font-medium tracking-[-0.045em] whitespace-nowrap transition-[scale,color] duration-[900ms] md:mt-3 md:text-[clamp(1.5rem,3.6vw,4.5rem)]",
                    EASE,
                    lit && "md:scale-[1.3]",
                    dimmed && "text-white/60",
                  )}
                >
                  {pillar.name}
                </span>
                {/* Only pointer devices see the extra line; its space is reserved so nothing jumps */}
                <span
                  className={cn(
                    "mt-5 hidden h-16 whitespace-nowrap transition-[opacity,translate] duration-500 md:block",
                    EASE,
                    lit ? "translate-y-0 opacity-100 delay-200" : "translate-y-2 opacity-0",
                  )}
                >
                  <span className="block">{pillar.line}</span>
                  <span className="mt-3 block font-medium text-[#c7f003]">See services &rarr;</span>
                </span>
              </Link>
            </motion.section>
          );
        })}
      </div>

      <AnimatePresence>
        {isOpen && (
          <PillarDetail key={openSlug} pillar={PILLARS[openIndex]} index={openIndex} />
        )}
      </AnimatePresence>
    </div>
  );
}
