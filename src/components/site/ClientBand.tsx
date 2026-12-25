import Image from "next/image";

import BrandSymbol from "@/components/site/BrandSymbol";

type BandItem = { name: string; logo?: { src: string; width: number; height: number; className: string } };

/** Logos are forced to white in CSS, so any logo with a transparent background works. */
const BAND: BandItem[] = [
  {
    name: "Helios Investments",
    logo: { src: "/brand_icons/Helios-trimmed.png", width: 3296, height: 1254, className: "h-8 md:h-10" },
  },
  {
    name: "Brookhaven Market",
    logo: { src: "/brand_icons/Brookhaven.svg", width: 280, height: 60, className: "h-6 md:h-7" },
  },
  {
    name: "Kianara",
    logo: { src: "/brand_icons/Kianara.png", width: 1074, height: 160, className: "h-5 md:h-6" },
  },
  { name: "Ruskin Chemipharm" },
  { name: "HD", logo: { src: "/brand_icons/HD.png", width: 284, height: 215, className: "h-7 md:h-8" } },
  { name: "BraceLab" },
  {
    name: "bumzee",
    logo: { src: "/brand_icons/bumzee-trimmed.png", width: 2093, height: 407, className: "h-5 md:h-6" },
  },
];

/** Each half must be wider than the screen for the loop to be seamless, hence the repeats. */
const REPEATS_PER_HALF = 3;

/** `belowFold` is for pages where the band starts off screen. */
export default function ClientBand({ belowFold = false }: { belowFold?: boolean }) {
  return (
    <div className="group overflow-hidden border-t border-white/12 py-3 text-white md:py-6">
      <div className="flex w-max animate-[marquee_70s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {Array.from({ length: REPEATS_PER_HALF * 2 }, (_, copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
            {BAND.map(({ name, logo }) => (
              <li key={name} className="flex shrink-0 items-center">
                {logo ? (
                  <Image
                    src={logo.src}
                    alt={copy === 0 ? name : ""}
                    width={logo.width}
                    height={logo.height}
                    sizes="160px"
                    loading={belowFold || copy > 0 ? "lazy" : "eager"}
                    fetchPriority="low"
                    className={`w-auto max-w-none opacity-85 brightness-0 invert ${logo.className}`}
                  />
                ) : (
                  <span className="text-lg font-medium opacity-85 tracking-[-0.03em] whitespace-nowrap md:text-xl">
                    {name}
                  </span>
                )}
                <BrandSymbol color="#e24826" className="mx-8 w-3 md:mx-12" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
