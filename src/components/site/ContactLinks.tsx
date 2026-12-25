"use client";

import { CONTACT_EMAIL, EMAIL_HREF, SOCIALS, WHATSAPP_HREF } from "@/data/booking";
import { trackMeta } from "@/lib/metaPixel";
import { cn } from "@/lib/utils";

const LINK_CLASS =
  "inline-flex h-11 items-center justify-center gap-2.5 border border-white/25 bg-[#000100]/80 px-4 text-[15px] font-medium tracking-[-0.01em] text-white transition-colors duration-200 hover:border-[#dfd3be] hover:bg-[#dfd3be] hover:text-[#000100] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white md:h-13 md:gap-3 md:px-5 md:text-base";
export const ICON = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-5 w-5 shrink-0",
} as const;

export const SOCIAL_ICONS = {
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" />
    </>
  ),
  LinkedIn: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M8 10.5V16M8 7.700h.01M12 16v-5.500M12 13c0-3.300 4.500-3.300 4.500 0v3" />
    </>
  ),
};

/** WhatsApp, email and our social pages, for people who would rather not fill in the form. */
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
      {/* Side by side on phones, so four buttons don't pile up */}
      <div className="flex gap-2">
        {SOCIALS.map(({ name, href }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(LINK_CLASS, "max-sm:flex-1")}
          >
            <svg {...ICON}>{SOCIAL_ICONS[name]}</svg>
            {name}
          </a>
        ))}
      </div>
    </div>
  );
}
