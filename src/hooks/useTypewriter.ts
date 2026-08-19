"use client";

import { useEffect, useState } from "react";

type UseTypewriterOptions = {
  /** ms per character. */
  speed?: number;
  /** ms to wait before the first character is revealed. */
  startDelay?: number;
  /** Called exactly once, when the full text has been revealed. */
  onComplete?: () => void;
};

/**
 * Reveals `fullText` one character at a time.
 *
 * Uses a chained `setTimeout` (not `setInterval`) so ticks can't drift or
 * overlap, and cleans up every pending timer on unmount/re-run — so as long
 * as the caller remounts (via a `key`) whenever it wants a fresh run, this
 * always starts clean with no leftover state from a previous run.
 */
export function useTypewriter(
  fullText: string,
  { speed = 32, startDelay = 0, onComplete }: UseTypewriterOptions = {}
) {
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let charTimer: ReturnType<typeof setTimeout> | undefined;

    const startTimer = setTimeout(() => {
      if (cancelled) return;

      if (fullText.length === 0) {
        onComplete?.();
        return;
      }

      let i = 0;
      const tick = () => {
        if (cancelled) return;
        i += 1;
        setRevealed(i);
        if (i < fullText.length) {
          charTimer = setTimeout(tick, speed);
        } else {
          onComplete?.();
        }
      };
      tick();
    }, startDelay);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      clearTimeout(charTimer);
    };
    // Only re-run when the text itself changes — the caller is expected to
    // remount (via `key`) for a full reset rather than rely on this effect
    // reacting to `speed`/`startDelay`/`onComplete` changing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullText]);

  return { revealed, isDone: revealed >= fullText.length };
}
