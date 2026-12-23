/**
 * Hero slide content + routing.
 *
 * Edit `HERO_SLIDES` to change what shows up in the hero carousel — each
 * slide's headline (typed out on screen), subheading, and CTA button
 * (label + in-page anchor it scrolls to). Nothing else needs to change.
 *
 * `headline` is a flat list of segments typed as one continuous stream of
 * characters. Each segment can carry its own color/classes (e.g. to
 * highlight a single word), and set `newLine: true` to start a new stacked
 * line rather than continuing the previous one. Example — "You built the
 * **product**," on line 1, "We build the **audience**." on line 2:
 * ```ts
 * headline: [
 *   { text: "You built the " },
 *   { text: "product", className: "text-[#c7f003]" },
 *   { text: "," },
 *   { text: "We build the ", newLine: true },
 *   { text: "audience", className: "text-[#FF5733]" },
 *   { text: "." },
 * ],
 * ```
 */

export type HeroHeadlineSegment = {
  text: string;
  /** Optional extra classes for this segment only, e.g. a highlight color. */
  className?: string;
  /** Set true to start this segment on a new stacked line. */
  newLine?: boolean;
};

export type HeroSlide = {
  id: string;
  headline: HeroHeadlineSegment[];
  subheading: string;
  cta: {
    label: string;
    /** In-page anchor, e.g. "#contact" — must match an existing section id. */
    href: string;
  };
};

export const HERO_CONFIG = {
  /** How long (ms) a slide stays on screen before auto-advancing. */
  autoAdvanceMs: 6000,
  /** Typewriter speed, ms per character. */
  typewriterSpeedMs: 32,
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "First",
    headline: [
      { text: "Oh, you finally made it!" },
      { text: "Let's get to work.", className: "text-[#FF5733]", newLine: true },
    ],
    subheading:
      "We are an independent, founder-led team obsessed with one thing; your growth.",
    cta: { label: "Let's Talk", href: "#contact" },
  },
  {
    id: "Objective",
    headline: [
      { text: "You built the " },
      { text: "product", className: "text-[#c7f003]" },
      { text: "," },
      { text: "We build the ", newLine: true },
      { text: "audience", className: "text-[#FF5733]" },
      { text: "." },
    ],
    subheading:
      "The hard part is done. Now let's make sure the world knows about it.",
    cta: { label: "Let's talk", href: "#contact" },
  },
  {
    id: "work",
    headline: [
      { text: "Ad spend means " },
      { text: "nothing without", className: "", newLine: true },
      { text: " ROI", className: "text-[#c7f003]"},
    ],
    subheading:
      "Most brands look the same, sound the same, and get ignored the same. We build brands people actually remember.",
    cta: { label: "Learn More", href: "#work" },
  },
  {
    id: "contact",
    headline: [
      { text: "Your brand " },
      { text: "called", className: "text-[#c7f003]" },
      { text: "." },
      { text: "It needs a ", className: "", newLine: true },
      { text: "personality", className: "text-[#FF5733]"},
      { text: ".", className: "" },
    ],
    subheading:
      "Most brands look the same, sound the same, and get ignored the same. We build brands people actually remember.",
    cta: { label: "Let's Talk", href: "#contact" },
  },
];
