"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState, useSyncExternalStore, type TouchEvent } from "react";

import { CtaLink } from "@/components/site/Cta";
import ScrollShade from "@/components/site/ScrollShade";
import SpatialStage from "@/components/site/SpatialStage";
import { CONTENT_DELAY, CURTAIN_EASE, EASE_OUT } from "@/components/site/motion";
import { PILLARS, type Pillar } from "@/data/pillars";
import { cn } from "@/lib/utils";

/** Starts gently: panels change size under a moving pointer, and a sudden start reads as a jolt. */
const EASE = "ease-[cubic-bezier(0.35,0,0.1,1)] motion-reduce:transition-none";

/** How far a finger must travel to count as a swipe, in px. */
const SWIPE = 36;

const HOVER_QUERY = "(hover: hover)";
function subscribeToHover(onChange: () => void) {
  const query = window.matchMedia(HOVER_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
/** False on phones and tablets. The server cannot know, so it assumes a mouse. */
const useCanHover = () =>
  useSyncExternalStore(subscribeToHover, () => window.matchMedia(HOVER_QUERY).matches, () => true);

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
      <ScrollShade side="top" />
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
          <motion.p {...rise(3)} className="mt-5 max-w-[34ch] text-lg leading-snug text-white/90 md:text-xl md:leading-snug">
            {pillar.intro}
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
              <p className="mt-2.5 max-w-[58ch] text-[15px] leading-relaxed text-white/75">{service.description}</p>
              {service.link && (
                <Link
                  href={service.link.href}
                  className="mt-2 inline-block py-1 text-[15px] text-[#dfd3be] underline decoration-[#e24826] underline-offset-4 transition-colors hover:text-white"
                >
                  {service.link.label}
                </Link>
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
            <Link
              href="/privacy"
              className="mt-10 block w-max text-[13px] text-white/65 transition-colors hover:text-white"
            >
              Privacy
            </Link>
          </motion.div>
        </div>
      </div>
      <ScrollShade side="bottom" />
    </motion.div>
  );
}

type PhonePanelProps = { pillar: Pillar; index: number; active: boolean; hidden: boolean; onChoose: () => void };

/** A panel's words on phones: a slim row that unfolds when it is the active one. */
function PhonePanel({ pillar, index, active, hidden, onChoose }: PhonePanelProps) {
  // Behind an open page these are only decoration, and that page has its own headings
  const Name = hidden ? "div" : "h2";
  return (
    <div
      inert={hidden}
      className={cn(
        "absolute inset-0 flex flex-col justify-end px-5 transition-[opacity,padding] duration-[900ms] md:hidden",
        EASE,
        // Closed, this centres the name in its row
        active ? "pb-5 [@media(max-height:500px)]:pb-2" : "pb-[calc((var(--row)-1.75rem)/2)]",
        hidden && "opacity-0 duration-300",
      )}
    >
      <div
        className={cn(
          "absolute inset-0 bg-[linear-gradient(transparent_15%,rgba(0,1,0,0.55)_50%,rgba(0,1,0,0.92))] transition-opacity duration-700",
          active ? "opacity-100" : "opacity-0",
        )}
      />
      <Name className="relative flex items-center justify-between">
        <span
          className={cn(
            "origin-bottom-left text-[1.75rem] leading-none font-medium tracking-[-0.045em] transition-[scale,color] duration-[900ms]",
            EASE,
            active ? "scale-[1.45] text-white [@media(max-height:500px)]:scale-100" : "text-white/75",
          )}
        >
          {pillar.name}
        </span>
        <span className={cn("text-[13px] text-[#ff6a45] transition-opacity duration-500", !active && "opacity-0")}>
          {number(index)}
        </span>
      </Name>
      <div
        inert={!active}
        className={cn(
          "relative grid transition-[grid-template-rows,opacity] duration-[900ms]",
          EASE,
          active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="pt-4 text-white [@media(max-height:500px)]:hidden">{pillar.line}</p>
          <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-white/75 [@media(max-height:600px)]:hidden">
            {pillar.services.map((service) => service.name).join(", ")}
          </p>
          <p className="pt-4 pb-1 text-[15px] font-medium text-[#c7f003] [@media(max-height:500px)]:pt-1">See services &rarr;</p>
        </div>
      </div>
      {/* The whole panel is the target: first tap unfolds it, the next opens its page */}
      {active ? (
        <Link
          href={`/services/${pillar.slug}`}
          aria-label={`See ${pillar.name} services`}
          className="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        />
      ) : (
        <button
          type="button"
          aria-label={`Show ${pillar.name}`}
          onClick={onChoose}
          className="absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        />
      )}
    </div>
  );
}

/**
 * Four tall panels. Pointing at one widens it and brings its picture into focus; choosing
 * it opens the full list. Touch screens cannot hover, so there one panel is always unfolded: tap
 * another or swipe to change it. Phones also stack the panels (see PhonePanel). Pictures live in public/services: a
 * still and a depth map per pillar (see SpatialStage).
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

  // Touch screens only. Follows the page that was opened, so closing it returns to the same panel.
  const [active, setActive] = useState(Math.max(openIndex, 0));
  if (isOpen && active !== openIndex) setActive(openIndex);
  const touch = useRef({ x: 0, y: 0 });
  const onTouchStart = ({ touches }: TouchEvent) => {
    touch.current = { x: touches[0].clientX, y: touches[0].clientY };
  };
  const onTouchEnd = ({ changedTouches }: TouchEvent) => {
    const x = changedTouches[0].clientX - touch.current.x;
    const y = changedTouches[0].clientY - touch.current.y;
    // Swipe the way the panels run: down the screen on phones, across it on tablets
    const [along, across] = window.innerWidth < 768 ? [y, x] : [x, y];
    if (isOpen || Math.abs(along) < SWIPE || Math.abs(along) < Math.abs(across)) return;
    setActive((current) => Math.min(Math.max(current - Math.sign(along), 0), PILLARS.length - 1));
  };
  const canHover = useCanHover();
  const pointed = canHover ? hovered : active;

  return (
    <div className="absolute inset-0">
      {!isOpen && <h1 className="sr-only">Services</h1>}
      {!plain && (
        <SpatialStage
          frames={frames}
          hovered={pointed}
          open={openIndex}
          onUnavailable={showStills}
        />
      )}
      <div
        className={cn(
          "flex h-full flex-col [--row:clamp(3rem,10svh,5.25rem)] [@media(max-height:500px)]:[--row:2.25rem] md:flex-row",
          // Nothing scrolls here, so a swipe should not drag the whole page around on phones
          !isOpen && "touch-pinch-zoom pt-20 pb-24 md:py-0",
        )}
        onPointerLeave={() => setHovered(null)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {PILLARS.map((pillar, index) => {
          const isThis = openIndex === index;
          const lit = isThis || (!isOpen && pointed === index);
          const dimmed = !isOpen && pointed !== null && !lit;

          return (
            <motion.section
              key={pillar.slug}
              aria-label={pillar.name}
              className={cn(
                // Contained: resizing one never makes the browser lay out what is inside the others
                "relative min-h-0 min-w-0 basis-0 overflow-hidden border-white/15 contain-strict transition-[flex-grow,flex-basis] duration-[900ms]",
                EASE,
                index > 0 && !isOpen && "border-t md:border-t-0 md:border-l",
                !isOpen && "max-md:basis-(--row)",
                !isOpen && (active === index ? "max-md:grow!" : "max-md:grow-[0.0001]!"),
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
              {/* Where this pillar's picture goes: SpatialStage draws here, behind the text */}
              <div
                ref={(node) => {
                  frames.current[index] = node;
                }}
                className={cn(
                  "absolute inset-y-0 right-0 max-md:transition-[left] max-md:duration-[900ms]",
                  EASE,
                  isThis ? "left-0 md:right-1/2" : active === index ? "left-[10%] md:left-0" : "left-[34%] md:left-0",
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
                      !isOpen && (active === index ? "max-md:brightness-100" : "max-md:brightness-50"),
                    )}
                  />
                )}
              </div>
              <div className="absolute inset-0 md:bg-[linear-gradient(rgba(0,1,0,0.5),transparent_18%,transparent_42%,rgba(0,1,0,0.82)_74%,rgba(0,1,0,0.95))]" />

              <PhonePanel
                pillar={pillar}
                index={index}
                active={active === index}
                hidden={isOpen}
                onChoose={() => setActive(index)}
              />

              <Link
                href={`/services/${pillar.slug}`}
                tabIndex={isOpen ? -1 : undefined}
                aria-hidden={isOpen}
                // Keyboard only: a tap also focuses the link, which made the panels jump
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setHovered(index);
                }}
                onBlur={() => setHovered(null)}
                className={cn(
                  "absolute inset-0 hidden flex-col justify-end p-8 pb-[15vh] transition-opacity duration-300 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white md:flex",
                  isOpen && "pointer-events-none opacity-0",
                )}
              >
                <span className={cn("text-sm transition-[color,translate] duration-500", lit ? "-translate-y-3 text-[#ff6a45]" : "text-white/70")}>
                  {number(index)}
                </span>
                <span
                  className={cn(
                    "mt-3 origin-bottom-left text-[clamp(1.5rem,3.6vw,4.5rem)] leading-none font-medium tracking-[-0.045em] whitespace-nowrap transition-[scale,color] duration-[900ms]",
                    EASE,
                    lit && "scale-[1.3]",
                    dimmed && "text-white/60",
                  )}
                >
                  {pillar.name}
                </span>
                {/* The extra line's space is reserved so nothing jumps */}
                <span
                  className={cn(
                    "mt-5 block h-16 whitespace-nowrap transition-[opacity,translate] duration-500",
                    EASE,
                    lit ? "translate-y-0 opacity-100 delay-200" : "translate-y-2 opacity-0",
                  )}
                >
                  <span className="block">{pillar.line}</span>
                  <span className="mt-3 block font-medium text-[#c7f003]">See services &rarr;</span>
                </span>
              </Link>
              {/* Tablets: the first tap unfolds a panel, the next one opens its page */}
              {!canHover && !isOpen && active !== index && (
                <button
                  type="button"
                  aria-label={`Show ${pillar.name}`}
                  onClick={() => setActive(index)}
                  className="absolute inset-0 hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white md:block"
                />
              )}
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
