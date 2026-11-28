import Image from "next/image";
import Link from "next/link";

import { SITE_LOGO_ALT, SITE_LOGO_SRC } from "@/constants/brand";

/**
 * Slim header for the standalone case study pages. The home page header relies
 * on in-page #anchors, which don't exist here, so this one links back out.
 */
export default function CaseStudyHeader() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="h-[5px] w-full bg-[#e24525]" />
      <div className="bg-[#18242e] shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="shrink-0" aria-label="atva home">
            <Image
              src={SITE_LOGO_SRC}
              alt={SITE_LOGO_ALT}
              width={120}
              height={40}
              className="h-12 w-auto"
              priority
            />
          </Link>

          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/case-studies"
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              All case studies
            </Link>
            <Link
              href="/#contact"
              className="group inline-flex items-stretch border border-[#dfd3be] text-sm text-white"
            >
              <span className="flex items-center px-4 py-2 sm:px-6">Contact</span>
              <span className="flex items-center justify-center border-l border-[#dfd3be] px-3 py-2 text-[#e24826] transition-colors duration-200 group-hover:bg-[#e24826] group-hover:text-[#dfd3be] sm:px-4">
                <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden>
                  <path
                    d="M3 8H13M13 8L9 4M13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
