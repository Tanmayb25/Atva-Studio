import Link from "next/link";

import { cn } from "@/lib/utils";

const BASE =
  "group inline-flex shrink-0 items-stretch font-medium tracking-[-0.01em] transition-[background-color,border-color,transform] duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60";
const VARIANTS = {
  solid: { box: "bg-[#dfd3be] text-[#000100]", arrow: "bg-[#e24826] text-[#000100]" },
  ghost: {
    box: "border border-[#dfd3be]/50 bg-[#000100]/80 text-white hover:border-[#dfd3be]",
    arrow:
      "border-l border-[#dfd3be]/50 text-[#e24826] group-hover:bg-[#e24826] group-hover:text-[#000100]",
  },
};
/**
 * Smaller on phones. 44px is the size Apple advises for touch, so the small button, drawn at 36px,
 * gets an invisible 4px margin that also takes taps.
 */
const SIZES = {
  sm: "relative h-9 text-sm after:absolute after:-inset-1 md:h-10 md:text-[15px] md:after:hidden",
  lg: "h-11 text-[15px] md:h-13 md:text-base",
};

type CtaProps = {
  label: string;
  variant?: keyof typeof VARIANTS;
  /** Only the large size has the arrow box. */
  size?: keyof typeof SIZES;
  className?: string;
  /** Rendered after the label, e.g. a close icon. */
  icon?: React.ReactNode;
};

function CtaContent({ label, variant = "solid", size = "lg", icon }: CtaProps) {
  // The label rolls up and a copy rolls in behind it on hover
  const roll =
    "block transition-transform duration-400 ease-[cubic-bezier(0.2,0.7,0.1,1)] motion-reduce:transition-none";
  return (
    <>
      <span
        className={cn(
          "flex flex-1 items-center justify-center gap-2 whitespace-nowrap",
          size === "lg" ? "px-4 max-[359px]:px-2.5 md:px-7" : "px-3.5 md:px-4",
        )}
      >
        <span className="relative block overflow-hidden leading-tight">
          <span className={cn(roll, "group-hover:-translate-y-full")}>{label}</span>
          <span aria-hidden className={cn(roll, "absolute inset-0 translate-y-full group-hover:translate-y-0")}>
            {label}
          </span>
        </span>
        {icon}
      </span>
      {size === "lg" && (
        <span
          aria-hidden
          className={cn(
            "flex w-10 max-[359px]:w-8 items-center justify-center transition-colors duration-300 md:w-13",
            VARIANTS[variant].arrow,
          )}
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5 md:h-4.5 md:w-4.5"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </span>
      )}
    </>
  );
}

function ctaClass({ variant = "solid", size = "lg", className }: CtaProps) {
  return cn(BASE, VARIANTS[variant].box, SIZES[size], className);
}

/** Looks like a button, for inside a card that is itself the link. */
export function CtaFace(cta: CtaProps) {
  return (
    <span className={ctaClass(cta)}>
      <CtaContent {...cta} />
    </span>
  );
}

export function CtaLink({ href, ...cta }: CtaProps & { href: string }) {
  return (
    <Link href={href} className={ctaClass(cta)}>
      <CtaContent {...cta} />
    </Link>
  );
}

export function CtaButton({
  label,
  variant,
  size,
  className,
  icon,
  ...props
}: CtaProps & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">) {
  const cta = { label, variant, size, className, icon };
  return (
    <button {...props} className={ctaClass(cta)}>
      <CtaContent {...cta} />
    </button>
  );
}
