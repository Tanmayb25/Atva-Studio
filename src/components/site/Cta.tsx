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
const SIZES = { sm: "h-10 text-[15px]", lg: "h-13 text-base" };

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
          size === "lg" ? "px-5 sm:px-7" : "px-4",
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
            "flex w-11 items-center justify-center transition-colors duration-300 sm:w-13",
            VARIANTS[variant].arrow,
          )}
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5"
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
