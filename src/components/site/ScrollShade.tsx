import { cn } from "@/lib/utils";

/**
 * Hides scrolling content behind the fixed bars. Put "top" first and "bottom" last inside the
 * scrolling element. "bottom" is for phones only, where the tabs sit at the bottom. Each runs
 * slightly past the screen edge, or a hairline of text shows there.
 */
export default function ScrollShade({ side }: { side: "top" | "bottom" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none sticky z-10 h-28 from-background to-transparent",
        side === "top"
          ? "-top-1 -mb-28 bg-linear-to-b from-65% md:from-background/90 md:from-0%"
          : "-bottom-1 -mt-28 bg-linear-to-t from-60% md:hidden",
      )}
    />
  );
}
