"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";

import { META_PIXEL_ID, trackMeta } from "@/lib/metaPixel";

// Meta's base code, limited to the live domain so our own testing never reaches the ad account.
// disablePushState stops Meta counting page changes itself, as the effect below already does.
const BASE_CODE = `if(/(^|\\.)atvastudio\\.com$/.test(location.hostname)){
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq.disablePushState=true;
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView');
}`;

/** Loads the Meta Pixel and counts each page view, including moves between pages without a reload. */
export default function MetaPixel() {
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  useEffect(() => {
    // The base code counts the first page
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    trackMeta("PageView");
  }, [pathname]);

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {BASE_CODE}
    </Script>
  );
}
