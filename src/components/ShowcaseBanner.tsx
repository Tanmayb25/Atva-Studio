"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

// Fluid size: scales with viewport width AND height (capped by both) so it
// never dwarfs the section on short/laptop screens, with sane min/max bounds.
// Position (top-1/2 + -translate-y-1/2) lives on this outer, non-animated
// wrapper rather than the motion.div below — framer-motion drives that
// element's own `transform` for the rotation, which would otherwise clobber
// a Tailwind translate utility on the same element.
const CREATIVE_SIZE_CLASS =
  "pointer-events-none absolute z-0 top-1/2 w-[clamp(120px,min(24vw,38vh),360px)] -translate-y-1/2 select-none";

export default function ShowcaseBanner() {
  const reduceMotion = !!useReducedMotion();

  return (
    <section className="relative h-[50vh] overflow-hidden bg-[#18242e]">
      {/* Background — two copies of the same creative, each spinning slowly about its own center. */}
      <div aria-hidden className={`${CREATIVE_SIZE_CLASS} -left-10`}>
        <motion.div
          initial={{ rotate: -15 }}
          animate={reduceMotion ? { rotate: -15 } : { rotate: 345 }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 50, repeat: Infinity, ease: "linear" }
          }
        >
          <Image
            src="/ATVAcreative-trimmed.png"
            alt=""
            width={3320}
            height={2837}
            className="h-auto w-full"
          />
        </motion.div>
      </div>
      <div aria-hidden className={`${CREATIVE_SIZE_CLASS} -right-10`}>
        <motion.div
          initial={{ rotate: 165 }}
          animate={reduceMotion ? { rotate: 165 } : { rotate: 525 }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 50, repeat: Infinity, ease: "linear" }
          }
        >
          <Image
            src="/ATVAcreative-trimmed.png"
            alt=""
            width={3320}
            height={2837}
            className="h-auto w-full"
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        {/* <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-sm md:text-base font-medium tracking-[0.3em] uppercase text-[#FF5733] mb-4"
        >
          What We Do
        </motion.p> */}

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight"
        >
          Words and Campaigns That
          <span className="block text-[#FF5733] mt-2">Actually convert</span>
        </motion.h2>

        {/* <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base md:text-lg text-white/70 max-w-2xl"
        >
          Strategy, design, content, and marketing, all under one roof.
        </motion.p> */}
      </div>
    </section>
  );
}
