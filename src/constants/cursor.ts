import type { Transition } from "framer-motion";

/** Custom cursor tuning. */
export const CURSOR_CONFIG = {
  /**
   * Brand accent used as the cursor's `mix-blend-mode: difference` source color. Difference
   * blending against the page's dominant dark background stays close to this color, so the
   * resting dot still reads as the brand orange; over lighter surfaces (Services cards, images)
   * the same math automatically shifts to a contrasting tone instead.
   */
  color: "#e24525",
  /** Resting diameter of the dot, in px. */
  dotSize: 10,
  /**
   * Diameter the cursor balloons up to while hovering an interactive element, in px. The
   * element is always rendered at this size and scaled down at rest (see `restScale` below), so
   * growing on hover is a pure transform — never a width/height change — and always stays
   * centered on the cursor point.
   */
  balloonSize: 64,
  /** Stacking above every other fixed element on the site (header's max is z-50). */
  zIndex: 9999,
} as const;

/** Resting scale that renders the `balloonSize` box as a `dotSize` dot. */
export const CURSOR_REST_SCALE = CURSOR_CONFIG.dotSize / CURSOR_CONFIG.balloonSize;

/** Tight spring for raw mouse position tracking. */
export const DOT_SPRING: Transition = {
  type: "spring",
  stiffness: 1000,
  damping: 50,
  mass: 0.2,
};

/** Spring for the resting ↔ ballooned scale change on hover. */
export const HOVER_SPRING: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 30,
};

/** Quick spring for the viewport-leave/enter opacity fade. */
export const FADE_SPRING: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 35,
};
