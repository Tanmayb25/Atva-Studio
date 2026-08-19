import Image from "next/image";

/**
 * Full-bleed image section — no copy, no padding, just the pillars
 * artwork filling the section edge-to-edge. Swaps to a portrait crop
 * below the md breakpoint since the desktop artwork is a wide landscape.
 */
export default function Pillars() {
  return (
    <section id="pillars" className="relative w-full bg-[#18242e]">
      <Image
        src="/services_desktop.png"
        alt="Our pillars"
        width={6000}
        height={3375}
        sizes="100vw"
        className="hidden h-auto w-full md:block"
      />
      <Image
        src="/services website.png"
        alt="Our pillars"
        width={3375}
        height={4219}
        sizes="100vw"
        className="block h-auto w-full md:hidden"
      />
    </section>
  );
}
