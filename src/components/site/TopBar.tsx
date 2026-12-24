"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { CtaLink } from "@/components/site/Cta";
import { EASE_OUT } from "@/components/site/motion";
import { SITE_LOGO_ALT, SITE_LOGO_SRC } from "@/constants/brand";
import { cn } from "@/lib/utils";

const TABS = [
  { section: "services", label: "Services" },
  { section: "clients", label: "Clients" },
];

const CloseIcon = (
  <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
    <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/** The logo never moves. Tabs, Book a call and Close appear once a view is open. */
export default function TopBar({ section, detail }: { section: string; detail?: string }) {
  const isOpen = section !== "";
  const appear = {
    initial: { opacity: 0, y: -10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT, delay: 0.5 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-20 items-center justify-between px-5 md:h-24 md:px-10">
      <Link href="/" aria-label="atva, home" className="pointer-events-auto">
        <Image
          src={SITE_LOGO_SRC}
          alt={SITE_LOGO_ALT}
          width={1255}
          height={438}
          sizes="140px"
          className="h-8 w-auto max-[359px]:h-6 md:h-10"
          priority
        />
      </Link>

      <AnimatePresence>
        {isOpen && (
          <motion.div key="actions" {...appear} className="pointer-events-auto flex items-center gap-2">
            {section !== "book" && <CtaLink href="/book" label="Book a call" size="sm" />}
            <CtaLink href="/" label="Close" variant="ghost" size="sm" icon={CloseIcon} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* The Meta Pixel needs a privacy link on every page. Pages that scroll have theirs at the end. */}
      {(!isOpen || (section === "services" && !detail)) && (
        <Link
          href="/privacy"
          className={cn(
            "pointer-events-auto text-[13px] text-white/65 transition-colors hover:text-white",
            isOpen && "fixed right-5 bottom-8 md:right-10",
          )}
        >
          Privacy
        </Link>
      )}

      {/* Centered at the top on desktop, within thumb reach at the bottom on phones */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            key="tabs"
            {...appear}
            aria-label="Explore"
            className={cn(
              "pointer-events-auto fixed inset-x-0 bottom-6 mx-auto flex w-max max-[359px]:ml-5 border border-[#dfd3be]/30 bg-[#000100]/95 p-1 md:absolute md:top-6 md:bottom-auto",
              // On phones it would sit on top of the booking form's button
              section === "book" && "max-md:hidden",
            )}
          >
            {TABS.map((tab) => {
              const selected = tab.section === section;
              return (
                <Link
                  key={tab.section}
                  href={`/${tab.section}`}
                  aria-current={selected ? "page" : undefined}
                  className={cn(
                    "relative flex h-9 items-center px-4 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-white md:h-10 md:px-5 md:text-base",
                    selected ? "text-[#000100]" : "text-white/65 hover:text-white",
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="tab-marker"
                      className="absolute inset-0 bg-[#dfd3be]"
                      transition={{ duration: 0.5, ease: EASE_OUT }}
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                </Link>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
