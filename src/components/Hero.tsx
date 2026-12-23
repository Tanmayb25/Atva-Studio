"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { HERO_CONFIG, HERO_SLIDES, type HeroSlide } from "@/constants/hero";
import { useTypewriter } from "@/hooks/useTypewriter";

// Shared box classes for the headline/subheading/CTA — used by both the
// invisible sizer and the real animated content so their dimensions always
// match exactly (see the layout-shift note in SlideContent below).
//
// Sized with clamp(min, base + Nvw, max) instead of breakpoint jumps:
// breakpoints only key off CSS-pixel viewport width, which a small
// high-DPI laptop panel can report in the same ~1280-1440px range as a
// much bigger external monitor — so a fixed md:/lg: size renders
// identically in CSS pixels on both, but reads far larger on the
// physically smaller screen. Scaling continuously with vw keeps the
// laptop-width range visibly smaller than the wide-desktop cap instead
// of both inheriting the same jump.
const HEADLINE_CLASS = "text-[clamp(1.5rem,1rem+3.2vw,4.5rem)] font-medium tracking-[-0.03em] leading-tight text-white";
const SUBHEADING_CLASS =
  "mt-4 max-w-2xl text-[clamp(1rem,0.75rem+0.6vw,1.5rem)] text-white/70";
const CTA_WRAPPER_CLASS = "mt-10";
// Same style as the Header's desktop "Contact" CTA (border, colors, arrow,
// hover swap) — see src/components/Header.tsx — but fluid-sized to hold
// its own in the wider hero content column without the vw-vs-DPI jump
// described above.
const CTA_LINK_CLASS =
  "group inline-flex items-stretch border border-[#dfd3be] text-[clamp(0.875rem,0.75rem+0.35vw,1.125rem)] text-white";
const CTA_LABEL_CLASS =
  "flex items-center px-[clamp(1.5rem,1rem+1.05vw,2.25rem)] py-[clamp(0.625rem,0.5rem+0.3vw,1rem)]";
const CTA_ICON_WRAP_CLASS =
  "flex items-center justify-center border-l border-[#dfd3be] px-[clamp(1rem,0.75rem+0.7vw,1.5rem)] py-[clamp(0.625rem,0.5rem+0.3vw,1rem)] text-[#e24826] transition-colors duration-200 group-hover:bg-[#e24826] group-hover:text-[#dfd3be]";
const CTA_ICON_CLASS =
  "h-[clamp(1rem,0.9rem+0.25vw,1.25rem)] w-[clamp(1rem,0.9rem+0.25vw,1.25rem)]";

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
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
  );
}

function scrollToAnchor(href: string) {
  const el = document.querySelector(href);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

type HeadlineLinesProps = {
  slideId: string;
  headline: HeroSlide["headline"];
  revealedChars: number;
  showCursor: boolean;
};

/**
 * Splits a flat "revealed character count" back out across the headline's
 * segments, grouping consecutive segments into stacked lines wherever a
 * segment sets `newLine: true` — so a line can mix multiple colors (e.g. one
 * highlighted word) while the whole headline still types as a single
 * continuous stream of characters.
 */
function HeadlineLines({ slideId, headline, revealedChars, showCursor }: HeadlineLinesProps) {
  const lines: (typeof headline)[number][][] = [];
  headline.forEach((segment) => {
    if (segment.newLine || lines.length === 0) {
      lines.push([segment]);
    } else {
      lines[lines.length - 1].push(segment);
    }
  });

  let consumed = 0;
  return (
    <>
      {lines.map((line, lineIndex) => (
        <span key={`${slideId}-line-${lineIndex}`} className="block">
          {line.map((segment, segIndex) => {
            const start = consumed;
            consumed += segment.text.length;
            const segmentRevealedCount = Math.max(
              0,
              Math.min(segment.text.length, revealedChars - start)
            );
            const isCurrentlyTyping =
              showCursor && revealedChars > start && revealedChars <= consumed;

            return (
              <span key={`${slideId}-line-${lineIndex}-seg-${segIndex}`} className={segment.className}>
                {segment.text.slice(0, segmentRevealedCount)}
                {isCurrentlyTyping && (
                  <span
                    aria-hidden
                    className="ml-1 inline-block h-[0.85em] w-[2px] translate-y-[0.1em] animate-pulse bg-current align-middle"
                  />
                )}
              </span>
            );
          })}
        </span>
      ))}
    </>
  );
}

type SlideContentProps = {
  slide: HeroSlide;
  reduceMotion: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
};

/**
 * Renders one slide's headline (typed out), subheading, and CTA.
 *
 * Mounted fresh (via a `key={slide.id}` on the caller) every time the active
 * slide changes, so all local state here — including the typewriter's — is
 * guaranteed to start from scratch on every slide transition.
 *
 * Layout is split into two overlaid layers of identical width:
 * 1. An `invisible` sizer that renders the slide's *fully revealed* headline,
 *    subheading, and CTA up front, in normal flow — this is what actually
 *    gives the wrapper its height/width.
 * 2. The real, animated content, absolutely positioned on top of the sizer.
 * Because the sizer already reserves the final size before any typing or
 * fade-in happens, nothing below/around the hero content ever shifts while
 * characters are being typed or the subheading/CTA fade in.
 */
function SlideContent({ slide, reduceMotion, onMouseEnter, onMouseLeave }: SlideContentProps) {
  const fullHeadline = slide.headline.map((segment) => segment.text).join("");
  const [typingDone, setTypingDone] = useState(reduceMotion);

  const { revealed, isDone } = useTypewriter(fullHeadline, {
    speed: HERO_CONFIG.typewriterSpeedMs,
    onComplete: () => setTypingDone(true),
  });

  // Reduced motion: skip the animation, show everything immediately.
  const effectiveRevealed = reduceMotion ? fullHeadline.length : revealed;
  const revealTransition = reduceMotion ? { duration: 0 } : { duration: 0.45 };

  return (
    <div
      className="relative max-w-xl md:max-w-[65%] lg:max-w-[70%]"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Invisible sizer — reserves the fully-revealed size up front. */}
      <div aria-hidden className="invisible">
        <h1 className={HEADLINE_CLASS}>
          <HeadlineLines
            slideId={slide.id}
            headline={slide.headline}
            revealedChars={fullHeadline.length}
            showCursor={false}
          />
        </h1>
        <p className={SUBHEADING_CLASS}>{slide.subheading}</p>
        <div className={CTA_WRAPPER_CLASS}>
          <span className={CTA_LINK_CLASS}>
            <span className={CTA_LABEL_CLASS}>{slide.cta.label}</span>
            <span className={CTA_ICON_WRAP_CLASS}>
              <ArrowRightIcon className={CTA_ICON_CLASS} />
            </span>
          </span>
        </div>
      </div>

      {/* Real, animated content — overlaid exactly on top of the sizer. */}
      <div className="absolute inset-0 left-0 top-0">
        <h1 className={HEADLINE_CLASS}>
          <HeadlineLines
            slideId={slide.id}
            headline={slide.headline}
            revealedChars={effectiveRevealed}
            showCursor={!isDone && !reduceMotion}
          />
        </h1>

        <AnimatePresence>
          {typingDone && (
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={revealTransition}
              className={SUBHEADING_CLASS}
            >
              {slide.subheading}
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {typingDone && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reduceMotion ? revealTransition : { ...revealTransition, delay: 0.15 }
              }
              className={CTA_WRAPPER_CLASS}
            >
              <motion.a
                href={slide.cta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToAnchor(slide.cta.href);
                }}
                className={CTA_LINK_CLASS}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className={CTA_LABEL_CLASS}>{slide.cta.label}</span>
                <span className={CTA_ICON_WRAP_CLASS}>
                  <ArrowRightIcon className={CTA_ICON_CLASS} />
                </span>
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = !!useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Restarts on every index change (auto tick or manual dot click) so each
  // slide always gets a full, consistent dwell time.
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, HERO_CONFIG.autoAdvanceMs);
    return () => clearInterval(timer);
  }, [activeIndex, isPaused]);

  // Respect prefers-reduced-motion: freeze the background video on its
  // first frame instead of autoplaying a looping motion clip.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay can be blocked by the browser; the poster/first frame
        // still renders, so this is a silent no-op.
      });
    }
  }, [reduceMotion]);

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#000100]">
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      >
        <source src="/IntroVid.mp4" type="video/mp4" />
      </video>

      {/* Dark gradient overlay — keeps headline/subheading/CTA legible over the video */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#000100] via-[#000100]/85 to-[#000100]/50"
      />

      {/* Static glow accents — does not change between slides */}
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#FF5733]/10 blur-[120px]" />
        <div className="absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-[#FF5733]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 md:px-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          >
            <SlideContent
              slide={slide}
              reduceMotion={reduceMotion}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-5 z-10 flex gap-2 sm:left-8 md:left-10">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === activeIndex ? "true" : undefined}
            onClick={() => setActiveIndex(i)}
            className={[
              "h-1.5 rounded-full transition-all duration-300",
              i === activeIndex
                ? "w-6 bg-[#FF5733]"
                : "w-1.5 bg-white/30 hover:bg-white/50",
            ].join(" ")}
          />
        ))}
      </div>

      {/* Brand mark — decorative, bottom-right corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-8 right-5 z-10 sm:right-8 md:right-10"
      >
        <Image
          src="/ATVA%20Symbol.png"
          alt=""
          width={295}
          height={294}
          className="h-auto w-[clamp(7.5rem,3.5rem+9vw,15rem)] opacity-80"
        />
      </div>
    </section>
  );
}
