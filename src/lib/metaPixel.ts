/** "ATVA Studio Website" in ATVA Studio's own Meta ad account. Public by design. */
export const META_PIXEL_ID = "1482373980133307";

declare global {
  interface Window {
    fbq?: (command: "track", event: string, params?: Record<string, string>) => void;
  }
}

/** Does nothing where the pixel is not loaded: localhost, previews and ad blockers. */
export function trackMeta(event: "PageView" | "Lead" | "Contact", params?: Record<string, string>) {
  window.fbq?.("track", event, params);
}
