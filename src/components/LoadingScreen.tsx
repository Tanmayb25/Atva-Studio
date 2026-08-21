"use client";

import * as React from "react";
import { GooeyLoader } from "@/components/ui/loader-10";

/** Minimum time the splash stays on screen, so it never just flashes. */
const MIN_VISIBLE_MS = 3000;
/** Must match the CSS transition duration below. */
const FADE_MS = 500;

/**
 * Full-screen splash shown on the site's initial load. Waits for the window
 * `load` event (fonts/images included), holds for a minimum duration so it
 * never flickers on fast connections, then fades out and unmounts itself.
 */
export default function LoadingScreen() {
  const [mounted, setMounted] = React.useState(true);
  const [fadingOut, setFadingOut] = React.useState(false);

  React.useEffect(() => {
    const start = Date.now();
    let fadeTimer: ReturnType<typeof setTimeout>;
    let unmountTimer: ReturnType<typeof setTimeout>;

    const dismiss = () => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);
      fadeTimer = setTimeout(() => {
        setFadingOut(true);
        unmountTimer = setTimeout(() => setMounted(false), FADE_MS);
      }, remaining);
    };

    if (document.readyState === "complete") {
      dismiss();
    } else {
      window.addEventListener("load", dismiss, { once: true });
    }

    return () => {
      window.removeEventListener("load", dismiss);
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  // Prevent background scroll while the splash is up.
  React.useEffect(() => {
    if (!mounted) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      aria-hidden={fadingOut}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#18242e] transition-opacity duration-500 ease-out"
      style={{ opacity: fadingOut ? 0 : 1 }}
    >
      <GooeyLoader
        primaryColor="#e24826"
        secondaryColor="#dfd3be"
        borderColor="#e24525"
      />
    </div>
  );
}
