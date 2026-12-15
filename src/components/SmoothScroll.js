"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }) {
  const pathname = usePathname();
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      autoRaf: false,
      anchors: { offset: -80 },
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    let resizeRaf = 0;
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(() => {
              lenis.resize();
              ScrollTrigger.refresh();
            });
          })
        : null;

    if (resizeObserver) {
      resizeObserver.observe(document.body);
    }

    return () => {
      cancelAnimationFrame(resizeRaf);
      resizeObserver?.disconnect();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    const rafId = requestAnimationFrame(() => {
      lenis.start();
      lenis.resize();
      ScrollTrigger.refresh();

      try {
        const rawReturn = sessionStorage.getItem("bytesencrypt:legal-return");
        const shouldRestore =
          sessionStorage.getItem("bytesencrypt:restore-scroll") === "1";
        const currentFull = window.location.pathname + window.location.search;

        if (rawReturn && pathname !== "/terms" && pathname !== "/privacy") {
          const parsed = JSON.parse(rawReturn);
          if (parsed?.path === currentFull && typeof parsed.scrollY === "number") {
            sessionStorage.removeItem("bytesencrypt:legal-return");
            sessionStorage.removeItem("bytesencrypt:restore-scroll");
            requestAnimationFrame(() => {
              lenis.scrollTo(parsed.scrollY, { immediate: true });
              window.scrollTo(0, parsed.scrollY);
            });
            return;
          }
        }
        if (shouldRestore && pathname !== "/terms" && pathname !== "/privacy") {
          sessionStorage.removeItem("bytesencrypt:restore-scroll");
        }
      } catch {
        // Ignore storage parse errors
      }

      const hash = window.location.hash;
      if (hash && hash.length > 1) {
        const targetId = hash.slice(1).split("?")[0];
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          requestAnimationFrame(() => {
            lenis.scrollTo(targetEl, { offset: -80 });
          });
        }
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return children ?? null;
}
