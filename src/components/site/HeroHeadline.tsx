"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { EASE_OUT } from "@/components/site/motion";

/** Shown in this order, then round again. Two short lines each. */
const HEADLINES = [
  ["You build the products.", "We build the audience."],
  ["Oh, you finally made it!", "Let's get to work."],
  ["Ad spend means", "nothing without ROI."],
  ["Your brand called.", "It needs a personality."],
];
const SUBHEADING = "Strategy, design, content and marketing from one founder-led team.";
const HOLD_MS = 6000;

type Props = {
  /** Whether this is the page's main heading. Other pages open over it with their own. */
  isHeading: boolean;
  playing: boolean;
  /** Reduced motion: keep the first headline. */
  still: boolean;
  onChange: () => void;
};

/** Headlines that change like a camera pulling focus. The subheading stays put. */
export default function HeroHeadline({ isHeading, playing, still, onChange }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!playing || paused || still) return;
    const timer = setTimeout(() => {
      setIndex((current) => (current + 1) % HEADLINES.length);
      onChange();
    }, HOLD_MS);
    return () => clearTimeout(timer);
  }, [index, playing, paused, still, onChange]);

  return (
    <>
      {isHeading && <h1 className="sr-only">{HEADLINES[0].join(" ")}</h1>}
      <div
        aria-hidden
        className="grid w-full text-[clamp(1.95rem,0.6rem+6vw,6.75rem)] leading-[1.03] font-medium tracking-[-0.045em]"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {/* Holds the height before the first headline arrives */}
        <p className="invisible col-start-1 row-start-1">
          <span className="block">&nbsp;</span>
          <span className="block">&nbsp;</span>
        </p>
        <AnimatePresence>
          {(playing || still || index > 0) && (
            <motion.p
              key={index}
              className="col-start-1 row-start-1"
              exit={{
                opacity: 0,
                scale: 1.035,
                filter: "blur(16px)",
                transition: { duration: 0.8, ease: [0.5, 0, 0.8, 0.4] },
              }}
            >
              {HEADLINES[index].map((line, order) => (
                <motion.span
                  key={line}
                  className="block whitespace-nowrap"
                  initial={still ? false : { opacity: 0, scale: 0.95, filter: "blur(20px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.55 + order * 0.16 }}
                >
                  {line}
                </motion.span>
              ))}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <motion.p
        className="mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-balance text-white/90 md:mt-6 md:text-lg"
        initial={{ opacity: 0, filter: "blur(10px)" }}
        animate={playing || still ? { opacity: 1, filter: "blur(0px)" } : undefined}
        transition={{ duration: 1.1, ease: EASE_OUT, delay: still ? 0 : 0.95 }}
      >
        {SUBHEADING}
      </motion.p>
    </>
  );
}
