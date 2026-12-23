import { cn } from "@/lib/utils";

/** The ATVA symbol in any color. Set the size with `className`. */
export default function BrandSymbol({ color, className }: { color: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("block aspect-square", className)}
      style={{ backgroundColor: color, mask: "url(/shapes/symbol.png) center / contain no-repeat" }}
    />
  );
}
