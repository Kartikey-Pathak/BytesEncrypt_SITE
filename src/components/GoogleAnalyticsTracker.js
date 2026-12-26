"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const GA_MEASUREMENT_ID = "G-96LL3BL1VX";

/**
 * Emits GA4 page views on client-side App Router navigations across all
 * routes and sub-routes without duplicating the initial page load.
 */
export default function GoogleAnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedUrlRef = useRef(null);

  useEffect(() => {
    const query = searchParams?.toString();
    const url = query ? `${pathname}?${query}` : pathname;

    if (lastTrackedUrlRef.current === null) {
      lastTrackedUrlRef.current = url;
      return;
    }

    if (lastTrackedUrlRef.current === url) return;
    lastTrackedUrlRef.current = url;

    const rafId = requestAnimationFrame(() => {
      if (typeof window.gtag === "function") {
        window.gtag("config", GA_MEASUREMENT_ID, {
          page_path: url,
          page_location: window.location.href,
          page_title: document.title,
        });
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [pathname, searchParams]);

  return null;
}
