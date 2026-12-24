import Image from "next/image";
import Link from "next/link";

import { CtaLink } from "@/components/site/Cta";
import { SITE_LOGO_ALT, SITE_LOGO_SRC } from "@/constants/brand";

/** Header for the case study and privacy pages. Matches the main site's top bar. */
export default function CaseStudyHeader({ closeHref = "/clients" }: { closeHref?: string }) {
  return (
    <header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b border-white/10 bg-background/90 px-5 backdrop-blur-md md:px-10">
      <Link href="/" aria-label="atva, home">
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
      <div className="flex items-center gap-2">
        <CtaLink href="/book" label="Book a call" size="sm" />
        <CtaLink href={closeHref} label="Close" variant="ghost" size="sm" />
      </div>
    </header>
  );
}
