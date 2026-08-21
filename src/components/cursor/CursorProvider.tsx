"use client";

import { animate, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

import {
  CURSOR_CONFIG,
  CURSOR_REST_SCALE,
  DOT_SPRING,
  FADE_SPRING,
  HOVER_SPRING,
} from "@/constants/cursor";

/** Interactive elements that balloon the cursor on hover — covers real links/buttons plus the
 *  Services cards, which are marked up as `role="button"` rather than a real `<button>`. */
const HOVER_SELECTOR = 'a, button:not(:disabled), [role="button"]';

const POINTER_FINE_QUERY = "(pointer: fine)";

// Module-level (not per-render) so identity stays stable across renders —
// useSyncExternalStore re-subscribes whenever `subscribe` changes identity.
function subscribeToPointerFine(onChange: () => void) {
  const mql = window.matchMedia(POINTER_FINE_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
function getPointerFineSnapshot() {
  return window.matchMedia(POINTER_FINE_QUERY).matches;
}
// No `window` on the server, so there's no way to know the real value up
// front — always report `false` there. useSyncExternalStore is built for
// exactly this: it renders the server snapshot on the client's first
// (hydration) pass too, then swaps in the real client snapshot right after,
// as a normal post-hydration update rather than a mismatch.
function getPointerFineServerSnapshot() {
  return false;
}

/**
 * Renders a branded custom cursor over the whole site and hides the native one: a small
 * `#e24525` dot at rest that balloons up in size while hovering any link/button (see
 * `HOVER_SELECTOR`). The dot uses `mix-blend-mode: difference` at all times, so it always reads
 * with contrast against whatever's beneath it without any per-element color logic — against the
 * page's dominant dark background that stays close to the original orange, and it automatically
 * shifts tone over lighter surfaces (e.g. the Services cards) as it grows.
 *
 * No-ops entirely on touch/coarse-pointer devices: native cursor stays untouched.
 */
export default function CursorProvider({ children }: { children: ReactNode }) {
  const isPointerFine = useSyncExternalStore(
    subscribeToPointerFine,
    getPointerFineSnapshot,
    getPointerFineServerSnapshot,
  );

  useEffect(() => {
    if (!isPointerFine) return;
    document.documentElement.classList.add("has-custom-cursor");
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, [isPointerFine]);

  // Raw pointer position, offset by half the cursor's (constant) rendered box size so it stays
  // centered on the mouse point regardless of the resting-vs-ballooned scale applied to it.
  const rawX = useMotionValue(-CURSOR_CONFIG.balloonSize);
  const rawY = useMotionValue(-CURSOR_CONFIG.balloonSize);
  const dotX = useSpring(rawX, DOT_SPRING);
  const dotY = useSpring(rawY, DOT_SPRING);
  const scale = useMotionValue(CURSOR_REST_SCALE);
  const opacity = useMotionValue(1);

  const hasMovedRef = useRef(false);

  // Position tracking + viewport-leave/enter fade.
  useEffect(() => {
    if (!isPointerFine) return;

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX - CURSOR_CONFIG.balloonSize / 2);
      rawY.set(e.clientY - CURSOR_CONFIG.balloonSize / 2);
      hasMovedRef.current = true;
    };
    const handleLeaveWindow = () => {
      if (hasMovedRef.current) animate(opacity, 0, FADE_SPRING);
    };
    const handleEnterWindow = () => {
      if (hasMovedRef.current) animate(opacity, 1, FADE_SPRING);
    };

    window.addEventListener("pointermove", handleMove);
    document.documentElement.addEventListener("mouseleave", handleLeaveWindow);
    document.documentElement.addEventListener("mouseenter", handleEnterWindow);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeaveWindow);
      document.documentElement.removeEventListener("mouseenter", handleEnterWindow);
    };
  }, [isPointerFine, rawX, rawY, opacity]);

  // Delegated hover detection — a single pair of listeners covers every link/button on the
  // site, so nothing needs to opt in individually.
  useEffect(() => {
    if (!isPointerFine) return;

    let current: Element | null = null;

    const handleOver = (e: MouseEvent) => {
      const match = (e.target as Element).closest?.(HOVER_SELECTOR);
      if (match && match !== current) {
        current = match;
        animate(scale, 1, HOVER_SPRING);
      }
    };
    const handleOut = (e: MouseEvent) => {
      if (!current) return;
      const related = e.relatedTarget as Node | null;
      // Still bubbling between children of the same hovered element — stay ballooned.
      if (related && current.contains(related)) return;
      current = null;
      animate(scale, CURSOR_REST_SCALE, HOVER_SPRING);
    };

    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, [isPointerFine, scale]);

  return (
    <>
      {children}
      {isPointerFine && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 rounded-full"
          style={{
            width: CURSOR_CONFIG.balloonSize,
            height: CURSOR_CONFIG.balloonSize,
            backgroundColor: CURSOR_CONFIG.color,
            mixBlendMode: "difference",
            zIndex: CURSOR_CONFIG.zIndex,
            x: dotX,
            y: dotY,
            scale,
            opacity,
          }}
        />
      )}
    </>
  );
}
