import type { CaseStudyGraphic } from "@/data/caseStudies";
import { cn } from "@/lib/utils";

/** A result as a picture, in the shape of a link preview. Everything scales with its width. */
export default function ResultGraphic({ graphic, className }: { graphic: CaseStudyGraphic; className?: string }) {
  return (
    <div className={cn("@container bg-[#000100]", className)}>
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <p className="flex flex-wrap items-baseline gap-x-[2.5cqw]">
          <span className="text-[21cqw] leading-[0.95] font-semibold tracking-[-0.055em] text-[#e24826]">
            {graphic.value}
          </span>{" "}
          <span className="text-[5.4cqw] leading-tight font-medium tracking-[-0.03em] text-[#dfd3be]">
            {graphic.label}
          </span>
        </p>
        <div>
          <p className="text-[3.7cqw] leading-snug text-[#dfd3be]/85">{graphic.period}</p>
          <p className="mt-[2.6cqw] border-t border-[#dfd3be]/25 pt-[2.6cqw] text-[3cqw] leading-snug text-[#dfd3be]/75">
            {graphic.note}
          </p>
        </div>
      </div>
    </div>
  );
}
