/** "ATVA Studio Website" in ATVA Studio's own Meta ad account. Public by design. */
export const META_PIXEL_ID = "1482373980133307";

type Params = Record<string, string>;

declare global {
  interface Window {
    fbq?: (command: "track" | "trackCustom", event: string, params?: Params) => void;
  }
}

// Both do nothing where the pixel is not loaded: localhost, previews and ad blockers.

/** Events Meta already knows, which ads can be optimised for. */
export function trackMeta(event: "Lead" | "Contact", params?: Params) {
  window.fbq?.("track", event, params);
}

/** Our own events. The name is what shows up in Events Manager. */
export function trackMetaClick(name: string, params?: Params) {
  window.fbq?.("trackCustom", name, params);
}

/** Names a click by where the link goes. WhatsApp and email count as Contact in ContactLinks. */
export function nameLinkClick(link: URL, siteHost: string): { name: string; about?: string } | null {
  if (!link.protocol.startsWith("http") || link.hostname === "wa.me") return null;
  if (link.hostname.endsWith("instagram.com")) return { name: "InstagramClick" };
  if (link.host !== siteHost) {
    return link.pathname.includes("/privacy") ? null : { name: "OutsideLinkClick", about: link.hostname };
  }
  const [, section, detail] = link.pathname.split("/");
  switch (section) {
    case "book":
      return { name: "BookCallClick" };
    case "services":
      return detail ? { name: "ServiceClick", about: detail } : { name: "SeeServicesClick" };
    case "clients":
      return { name: "ClientsClick" };
    case "newsletter":
      return { name: "NewsletterClick" };
    case "case-studies":
      return detail ? { name: "CaseStudyClick", about: detail } : { name: "AllCaseStudiesClick" };
    default:
      return null;
  }
}
