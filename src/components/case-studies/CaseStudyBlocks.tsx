import Image from "next/image";

import type { CaseStudyBlock, CaseStudyImage } from "@/data/caseStudies";

const IMAGE_SIZES = "(min-width: 1024px) 960px, 100vw";

function Figure({ image, sizes = IMAGE_SIZES }: { image: CaseStudyImage; sizes?: string }) {
  return (
    <figure>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        className="h-auto w-full rounded-2xl border border-[#dfd3be]/10"
      />
      {image.caption && (
        <figcaption className="mt-3 text-sm text-white/50">{image.caption}</figcaption>
      )}
    </figure>
  );
}

const CARD_COLUMNS: Record<number, string> = {
  1: "",
  2: "md:grid-cols-2",
};

/** Renders a section's content blocks in order. Text stays real HTML for search engines. */
export default function CaseStudyBlocks({ blocks }: { blocks: CaseStudyBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i} className="max-w-3xl text-base leading-relaxed text-white/75 md:text-lg">
                {block.text}
              </p>
            );

          case "h3":
            return (
              <h3
                key={i}
                className="max-w-3xl pt-4 text-xl font-semibold tracking-tight text-white md:text-2xl"
              >
                {block.text}
              </h3>
            );

          case "bullets":
            return (
              <ul key={i} className="max-w-3xl space-y-3">
                {block.items.map((item, j) => (
                  <li
                    key={j}
                    className="relative pl-6 text-base leading-relaxed text-white/75 before:absolute before:top-[0.7em] before:left-0 before:h-2 before:w-2 before:rounded-full before:bg-[#e24826] md:text-lg"
                  >
                    {item.lead && <strong className="font-semibold text-white">{item.lead} </strong>}
                    {item.text}
                  </li>
                ))}
              </ul>
            );

          case "ordered":
            return (
              <ol key={i} className="max-w-3xl space-y-4">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-4 text-base leading-relaxed text-white/75 md:text-lg">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e24826] text-sm font-bold text-white">
                      {j + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            );

          case "cards":
            return (
              <div
                key={i}
                className={`grid gap-4 ${CARD_COLUMNS[block.items.length] ?? "md:grid-cols-3"}`}
              >
                {block.items.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[#dfd3be]/10 bg-[#1d2b37] p-6"
                  >
                    <h4 className="mb-3 text-base font-semibold text-white md:text-lg">{card.title}</h4>
                    <p className="text-sm leading-relaxed text-white/70 md:text-base">{card.text}</p>
                  </div>
                ))}
              </div>
            );

          case "image":
            return <Figure key={i} image={block.image} />;

          case "images":
            return (
              <div key={i} className="grid gap-4 md:grid-cols-2">
                {block.images.map((image) => (
                  <Figure key={image.src} image={image} sizes="(min-width: 1024px) 470px, 100vw" />
                ))}
              </div>
            );

          case "link":
            return (
              <a
                key={i}
                href={block.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-stretch border border-[#dfd3be] text-sm text-white"
              >
                <span className="flex items-center px-5 py-3">{block.label}</span>
                <span className="flex items-center justify-center border-l border-[#dfd3be] px-4 text-[#e24826] transition-colors duration-200 group-hover:bg-[#e24826] group-hover:text-[#dfd3be]">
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
              </a>
            );
        }
      })}
    </div>
  );
}
