"use client";

import Script from "next/script";
import { useEffect } from "react";

import { META_PIXEL_ID, nameLinkClick, trackMetaClick } from "@/lib/metaPixel";

// Meta's base code, limited to the live domain so our own testing never reaches the ad account.
// autoConfig is off because it logs every click as "SubscribedButtonClick". Meta's script counts
// moves between pages itself and ignores any repeat PageView we send, so we only send the first.
const BASE_CODE = `if(/(^|\\.)atvastudio\\.com$/.test(location.hostname)){
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,'${META_PIXEL_ID}');
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView');
}`;

/** Loads the Meta Pixel and reports link clicks under readable names. */
export default function MetaPixel() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      const click = link && nameLinkClick(new URL(link.href), window.location.host);
      if (!click) return;
      trackMetaClick(click.name, {
        ...(click.about && { content_name: click.about }),
        from_page: window.location.pathname,
      });
    };
    // Capture runs before the link changes the page, so from_page is right
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {BASE_CODE}
    </Script>
  );
}
