"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import BrandSymbol from "@/components/site/BrandSymbol";
import ClientBand from "@/components/site/ClientBand";
import { CtaLink } from "@/components/site/Cta";
import HeroHeadline from "@/components/site/HeroHeadline";
import LensReel from "@/components/site/LensReel";
import { EASE_OUT } from "@/components/site/motion";
import { NEWSLETTERS } from "@/data/newsletters";
import { cn } from "@/lib/utils";

/** Let the curtain finish covering the reel before pausing it. */
const PAUSE_DELAY_MS = 1100;
const VIDEO_BRIGHTNESS = 0.6;
const AV1 = 'video/mp4; codecs="av01.0.08M.10"';
const PORTRAIT_PHONE = "(max-width: 767px) and (orientation: portrait)";

const noSubscription = () => () => {};

/** The first screen: showreel, headline, two ways in, and the client band. */
export default function HomeStage({ active }: { active: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  // Everything on top waits for the lens to open. Without motion there is no opening.
  const [opened, setOpened] = useState(false);
  // The reel is large: fetch it only once home is shown, and after the page's own code has loaded
  const hydrated = useSyncExternalStore(noSubscription, () => true, () => false);
  const [wanted, setWanted] = useState(active);
  if (active && !wanted) setWanted(true);
  const loadReel = hydrated && wanted;
  // Hidden once another page covers it, or the browser keeps moving the logo band behind that page
  const [covered, setCovered] = useState(!active);
  if (active && covered) setCovered(false);
  const [ripple, setRipple] = useState(0);
  const ready = opened || !!reduceMotion;
  const handleOpen = useCallback(() => setOpened(true), []);
  const sendRipple = useCallback(() => setRipple((count) => count + 1), []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active && !reduceMotion) {
      // Autoplay can be blocked by the browser. The poster stays up, so there is nothing to handle.
      video.play().catch(() => {});
      return;
    }
    const timer = setTimeout(() => video.pause(), reduceMotion ? 0 : PAUSE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [active, reduceMotion, loadReel]);

  useEffect(() => {
    if (active) return;
    const timer = setTimeout(() => setCovered(true), PAUSE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [active]);

  const state = active && ready ? "shown" : "hidden";

  return (
    <main inert={!active} className={cn("absolute inset-0 overflow-hidden", covered && "invisible")}>
      <div aria-hidden className="absolute inset-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          style={{ opacity: VIDEO_BRIGHTNESS }}
          poster={wanted ? "/reel/poster.jpg" : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          {loadReel && (
            <>
              {/* AV1 is less than half the size. Browsers without it use the mp4 after it. */}
              <source src="/reel/reel-vertical-av1.mp4" type={AV1} media={PORTRAIT_PHONE} />
              <source src="/reel/reel-vertical.mp4" type="video/mp4" media={PORTRAIT_PHONE} />
              <source src="/reel/reel-720.mp4" type="video/mp4" media="(max-width: 767px)" />
              <source src="/reel/reel-1080-av1.mp4" type={AV1} />
              <source src="/reel/reel-1080.mp4" type="video/mp4" />
            </>
          )}
        </video>
        {!reduceMotion && (
          <LensReel
            video={videoRef}
            active={active}
            ripple={ripple}
            brightness={VIDEO_BRIGHTNESS}
            onOpen={handleOpen}
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,1,0,0.4),transparent_25%,transparent_65%,rgba(0,1,0,0.9))]" />
        {/* Soft shade behind the words, so they stay readable over the busier shots */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_42%_at_50%_48%,rgba(0,1,0,0.68),rgba(0,1,0,0.45)_50%,transparent)]" />
      </div>

      {/* The symbol the lens opens from: plays once, when the site first loads */}
      {!reduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8, rotate: -40 }}
          animate={
            opened
              ? { opacity: 0, scale: 2.6, rotate: 60, filter: "blur(14px)" }
              : { opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }
          }
          transition={{ duration: opened ? 0.9 : 0.5, ease: EASE_OUT }}
        >
          <BrandSymbol color="#e24826" className="w-20 md:w-24" />
        </motion.div>
      )}

      <motion.div
        initial="hidden"
        animate={state}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 pb-10 text-center md:px-10 md:[@media(min-height:481px)_and_(max-height:720px)]:pb-28">
          <HeroHeadline isHeading={active} playing={active && ready} still={!!reduceMotion} onChange={sendRipple} />

          <motion.div
            className="mt-7 flex justify-center gap-2 md:mt-10 md:gap-3"
            variants={{
              hidden: { opacity: 0, y: 12, transition: { duration: 0.25 } },
              shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT, delay: 1.1 } },
            }}
          >
            <CtaLink href="/book" label="Book a call" />
            <CtaLink href="/services" label="See services" variant="ghost" />
          </motion.div>
        </div>

        <motion.div
          className="absolute inset-x-0 bottom-0"
          variants={{
            hidden: { opacity: 0, transition: { duration: 0.25 } },
            shown: { opacity: 1, transition: { duration: 0.9, delay: 1.3 } },
          }}
        >
          {/* No room for it on a phone held sideways */}
          <div className="flex justify-center px-5 pb-1 md:pb-2 [@media(max-height:480px)]:hidden">
            <Link
              href="/newsletter"
              className="group inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium tracking-[-0.01em] text-white focus-visible:outline-2 focus-visible:outline-white md:text-[15px]"
            >
              <span className="flex flex-col items-center gap-x-3 leading-snug md:flex-row">
                <span className="text-[13px] text-white/70 md:text-[15px]">Newsletter</span>
                <span className="underline decoration-white/35 underline-offset-4 transition-colors duration-300 group-hover:decoration-white group-focus-visible:decoration-white">
                  {NEWSLETTERS[0].teaser}
                </span>
              </span>
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-4 w-4 shrink-0 self-end text-[#e24826] max-md:mb-1 md:self-center transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
          <section aria-label="Clients">
            <ClientBand />
          </section>
        </motion.div>
      </motion.div>
    </main>
  );
}
