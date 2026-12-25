"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { ICON, SOCIAL_ICONS } from "@/components/site/ContactLinks";
import { SITE_LOGO_ALT, SITE_LOGO_SRC } from "@/constants/brand";
import { SOCIALS } from "@/data/booking";

const LINKS = [
  { label: "Performance marketing agency in Pune", href: "/performance-marketing-agency-pune" },
  { label: "Meta ads agency for D2C brands", href: "/meta-ads-agency-for-d2c-brands" },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-12 px-6 border-t border-[#3C3C3C]"
    >
      <div className="max-w-6xl mx-auto">
        <nav
          aria-label="More from ATVA"
          className="mb-10 flex flex-col items-center gap-x-8 gap-y-3 text-sm md:flex-row"
        >
          {LINKS.map(({ label, href }) => (
            <Link key={href} href={href} className="text-white/65 transition-colors hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:gap-5">
            <Link href="/" aria-label="atva, home" className="shrink-0 opacity-90 transition-opacity hover:opacity-100">
              <Image
                src={SITE_LOGO_SRC}
                alt={SITE_LOGO_ALT}
                width={112}
                height={36}
                className="h-8 w-auto"
              />
            </Link>
            <p className="text-center text-sm text-white/50 md:text-left">
              © 2026 atva. All rights reserved.
            </p>
          </div>

          {/* Social & Links */}
          <div className="flex items-center gap-8">
            {SOCIALS.map(({ name, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/65 transition-colors hover:text-[#e24826]"
                aria-label={name}
              >
                <svg {...ICON}>{SOCIAL_ICONS[name]}</svg>
              </a>
            ))}

            <Link href="/privacy" className="text-sm text-white/65 transition-colors hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
