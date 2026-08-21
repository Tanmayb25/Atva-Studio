"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// Same fluid-size background creative as ShowcaseBanner — kept local since the
// rest of the codebase duplicates small per-section pieces (see Header/Hero's
// ArrowRightIcon) rather than sharing them across components.
// Position (top-1/2 + -translate-y-1/2) lives on this outer, non-animated
// wrapper rather than the motion.div below — framer-motion drives that
// element's own `transform` for the rotation, which would otherwise clobber
// a Tailwind translate utility on the same element.
const CREATIVE_SIZE_CLASS =
  "pointer-events-none absolute z-0 top-1/2 w-[clamp(120px,min(24vw,38vh),360px)] -translate-y-1/2 select-none";

const BUTTON_BASE_CLASS =
  "block w-full rounded-lg px-6 py-4 text-center text-lg font-bold text-[#18242e] shadow-[0_8px_0_0_rgba(0,0,0,0.25)] transition-colors duration-200 sm:px-8 sm:py-6 sm:text-2xl";

function scrollToAnchor(href: string) {
  const el = document.querySelector(href);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export default function AiOptIn() {
  const reduceMotion = !!useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#18242e] py-24 md:flex md:max-h-[80vh] md:items-center md:justify-center md:py-16">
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
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-4xl text-3xl font-bold leading-tight text-[#c6e641] md:text-5xl lg:text-6xl"
        >
          Do you like using AI to generate your Brand&apos;s content?
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-12 flex w-full max-w-[280px] flex-col gap-4 sm:max-w-md sm:gap-6"
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/ai-content"
              className={`${BUTTON_BASE_CLASS} bg-[#c6e641] hover:bg-[#d4f25a]`}
            >
              Yes
            </Link>
          </motion.div>

          <motion.button
            type="button"
            onClick={() => scrollToAnchor("#contact")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`${BUTTON_BASE_CLASS} bg-[#c6e641] hover:bg-[#d4f25a]`}
          >
            No
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
