"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { CtaLink } from "@/components/site/Cta";
import ScrollShade from "@/components/site/ScrollShade";
import { CONTENT_DELAY } from "@/components/site/motion";
import { CLIENTS, MORE_CLIENTS, type Client } from "@/data/clients";
import { cn } from "@/lib/utils";

const EASE = "ease-[cubic-bezier(0.2,0.7,0.1,1)]";

/** A client's row: a link when there is a case study to open. */
function Row({
  slug,
  children,
  ...focus
}: {
  slug?: string;
  children: ReactNode;
  onFocus: () => void;
  onBlur: () => void;
}) {
  const className =
    "flex flex-col gap-3 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e24826] md:flex-row md:items-baseline md:justify-between md:gap-4 md:py-6";
  if (!slug) return <div className={className}>{children}</div>;
  return (
    <Link href={`/case-studies/${slug}`} className={className} {...focus}>
      {children}
    </Link>
  );
}

/** Backdrop for one client. All are stacked and crossfade as the active row changes. */
function ClientScene({ client, active }: { client: Client; active: boolean }) {
  const drift = cn(
    "transition-transform duration-[7000ms] ease-[cubic-bezier(0.2,0.6,0.2,1)] motion-reduce:transition-none",
    active ? "scale-100" : "scale-[1.07]",
  );

  return (
    <div
      className={cn(
        "absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none",
        EASE,
        active ? "opacity-100" : "opacity-0",
      )}
    >
      {client.image ? (
        <div className="absolute inset-y-0 right-0 w-full [mask-image:linear-gradient(transparent,#000_30%)] md:w-[76%] md:[mask-image:linear-gradient(90deg,transparent,#000_42%)]">
          <Image
            src={client.image.src}
            alt=""
            fill
            sizes="(min-width: 768px) 76vw, 100vw"
            className={cn("object-cover", drift)}
            style={{
              objectPosition: client.image.position ?? "50% 40%",
              filter: `brightness(${client.image.brightness ?? 0.6}) saturate(0.8)`,
            }}
          />
          {/* Keeps the text readable: all over on phones, behind the right-hand labels on desktop */}
          <div className="absolute inset-0 bg-background/60 md:bg-transparent md:bg-linear-to-l md:from-background/75 md:to-transparent md:to-40%" />
        </div>
      ) : (
        <>
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(55% 60% at 74% 52%, rgba(${client.tint}, 0.2), transparent 72%)`,
            }}
          />
          <div className="absolute inset-y-0 right-[-4vw] flex items-center">
            <span
              className={cn(
                "origin-right text-[clamp(6rem,17vw,18rem)] leading-none font-medium tracking-tighter whitespace-nowrap",
                drift,
              )}
              style={{ color: `rgba(${client.tint}, 0.09)` }}
            >
              {client.name}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

/**
 * Large type list of clients. Pointing at (or tabbing to) a row lights it up, dims the others and
 * fades that client's photo in behind the list. Touch screens have no hover, so there the row
 * nearest the middle of the screen is the active one.
 */
export default function ClientsView() {
  const [active, setActive] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia("(hover: hover)").matches) return;

    const rows = Array.from(list.children);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = rows.indexOf(entry.target);
          if (entry.isIntersecting) setActive(index);
          else setActive((current) => (current === index ? null : current));
        }
      },
      // Collapse the viewport to a line across its middle.
      { rootMargin: "-50% 0px -50% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="absolute inset-0">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {CLIENTS.map((client, index) => (
          <ClientScene key={client.name} client={client} active={active === index} />
        ))}
      </div>

      <div className="absolute inset-0 overflow-y-auto overscroll-contain">
        <ScrollShade side="top" />
        <div className="mx-auto max-w-7xl px-5 pt-32 pb-32 md:px-10 md:pt-40 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: CONTENT_DELAY }}
        >
          <h1 className="text-2xl leading-tight font-medium tracking-[-0.03em] text-white md:text-3xl lg:text-4xl">
            Built For Them.
            <br />
            Ready For You.
          </h1>
          <p className="mt-4 text-base text-white/70">
            Brands who&apos;ve trusted us to drive their growth
          </p>
        </motion.div>

        <ul
          ref={listRef}
          className="mt-12 border-t border-white/10"
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setActive(null);
          }}
        >
          {CLIENTS.map((client, index) => (
            <motion.li
              key={client.name}
              className="border-b border-white/10"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: CONTENT_DELAY + 0.1 + index * 0.055 }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActive(index);
              }}
            >
              <Row
                slug={client.caseStudySlug}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
              >
                <span
                  className={cn(
                    "text-[clamp(1.75rem,0.4rem+3.6vw,3.5rem)] leading-none font-medium tracking-[-0.03em] transition-[color,transform] duration-300 motion-reduce:transition-none",
                    EASE,
                    active === null && "text-white/85",
                    active === index && "translate-x-1.5 text-white",
                    active !== null && active !== index && "text-white/60 md:text-white/50",
                  )}
                >
                  {client.name}
                </span>
                <span className="flex shrink-0 flex-wrap items-center gap-x-3.5 gap-y-2 text-[13px] text-white/80">
                  <span className="border border-white/25 bg-background/60 px-2.5 py-1 text-xs leading-tight text-white">
                    {client.work}
                  </span>
                  {client.kind}
                </span>
              </Row>
            </motion.li>
          ))}
        </ul>

        <div className="mt-14">
          <p className="mb-3.5 text-xs tracking-[0.08em] text-white/65 uppercase">
            Also worked with
          </p>
          <ul className="grid grid-cols-2 gap-x-6 border-t border-white/10 md:grid-cols-3 md:gap-x-10">
            {MORE_CLIENTS.map((name) => (
              <li
                key={name}
                className="border-b border-white/10 py-3.5 text-lg font-medium text-white/75 md:text-xl"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex items-end justify-between">
          <CtaLink href="/case-studies" label="All case studies" variant="ghost" />
          <Link href="/privacy" className="text-[13px] text-white/65 transition-colors hover:text-white">
            Privacy
          </Link>
        </div>
        </div>
        <ScrollShade side="bottom" />
      </div>
    </div>
  );
}
