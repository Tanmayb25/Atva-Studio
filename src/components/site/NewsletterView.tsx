"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { CtaFace } from "@/components/site/Cta";
import ScrollShade from "@/components/site/ScrollShade";
import { CONTENT_DELAY } from "@/components/site/motion";
import { NEWSLETTERS } from "@/data/newsletters";
import { cn } from "@/lib/utils";

const CARD_CLASS = "grid gap-6 md:grid-cols-[3fr_2fr] md:items-center md:gap-12";

/** One issue. The whole card is the link, once the article is posted. */
function Issue({ issue, first }: { issue: (typeof NEWSLETTERS)[number]; first: boolean }) {
  const content = (
    <>
      <Image
        src={issue.image.src}
        alt={issue.image.alt}
        width={1200}
        height={675}
        sizes="(min-width: 1280px) 720px, (min-width: 768px) 56vw, 100vw"
        priority={first}
        className={cn(
          "h-auto w-full",
          // The shop lights go off
          issue.link &&
            "transition-[filter] duration-300 motion-safe:group-hover:brightness-[0.3] motion-safe:group-focus-visible:brightness-[0.3]",
        )}
      />
      <div>
        <h2 className="text-2xl leading-tight font-medium tracking-[-0.03em] text-balance md:text-3xl lg:text-4xl">
          {issue.title}
        </h2>
        <p className="mt-3 text-[15px] text-white/70 md:mt-4">{issue.label}</p>
        <div className="mt-6 md:mt-8">
          {issue.link ? (
            <CtaFace label="Read it on LinkedIn" />
          ) : (
            <p className="text-[15px] font-medium text-[#dfd3be]">Coming soon on LinkedIn</p>
          )}
        </div>
      </div>
    </>
  );

  if (!issue.link) return <div className={CARD_CLASS}>{content}</div>;
  return (
    <a
      href={issue.link}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        CARD_CLASS,
        "group focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white",
      )}
    >
      {content}
    </a>
  );
}

/** Every issue of the newsletter, newest first. The articles themselves are on LinkedIn. */
export default function NewsletterView() {
  const rise = (order: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: CONTENT_DELAY + order * 0.1 },
  });

  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain">
      <ScrollShade side="top" />
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-32 md:px-10 md:pt-36 md:pb-20">
        <motion.div {...rise(0)}>
          <h1 className="text-[2rem] leading-tight font-medium tracking-[-0.03em] md:text-5xl">
            Thrilled to Announce
          </h1>
          <p className="mt-3 max-w-xl text-base text-white/70 md:mt-4 md:text-lg">
            Our newsletter on the brands getting sold, shut and funded, and what founders should copy or avoid.
          </p>
        </motion.div>

        <motion.ul {...rise(1)} className="mt-10 space-y-16 md:mt-12 md:space-y-20">
          {NEWSLETTERS.map((issue, index) => (
            <li key={issue.label}>
              <Issue issue={issue} first={index === 0} />
            </li>
          ))}
        </motion.ul>

        <div className="mt-16 text-right">
          <Link href="/privacy" className="text-[13px] text-white/65 transition-colors hover:text-white">
            Privacy
          </Link>
        </div>
      </div>
      <ScrollShade side="bottom" />
    </div>
  );
}
