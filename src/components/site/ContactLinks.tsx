"use client";

import { CONTACT_EMAIL, EMAIL_HREF, WHATSAPP_HREF } from "@/data/booking";
import { trackMeta } from "@/lib/metaPixel";
import { cn } from "@/lib/utils";

const LINK_CLASS =
  "inline-flex h-11 items-center justify-center gap-2.5 border border-white/25 bg-[#000100]/80 px-4 text-[15px] font-medium tracking-[-0.01em] text-white transition-colors duration-200 hover:border-[#dfd3be] hover:bg-[#dfd3be] hover:text-[#000100] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white md:h-13 md:gap-3 md:px-5 md:text-base";
const ICON = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-5 w-5 shrink-0",
} as const;

/** WhatsApp and email, for people who would rather not fill in the form. */
export default function ContactLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2 sm:flex-row sm:flex-wrap", className)}>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className={LINK_CLASS}
        onClick={() => trackMeta("Contact", { content_name: "WhatsApp" })}
      >
        <svg {...ICON}>
          <path d="M3 21l1.7-5A9 9 0 1 1 8.2 19.4z" />
          <path d="M9 8.2c-.6 3.6 3.200 7.400 6.800 6.800l.4-1.900-2.100-1-1 1c-1-.5-1.800-1.300-2.300-2.300l1-1-1-2.100z" />
        </svg>
        WhatsApp us
      </a>
      {/* The address stays visible so it can be copied when no mail app is set up */}
      <a
        href={EMAIL_HREF}
        className={LINK_CLASS}
        onClick={() => trackMeta("Contact", { content_name: "Email" })}
      >
        <svg {...ICON}>
          <path d="M3 5.500h18v13H3z" />
          <path d="M3.500 6.500l8.500 6.500 8.500-6.500" />
        </svg>
        {CONTACT_EMAIL}
      </a>
    </div>
  );
}
