"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useHoverResetOnNavigate(resetFn) {
  const pathname = usePathname();
  const resetRef = useRef(resetFn);
  resetRef.current = resetFn;

  useEffect(() => {
    resetRef.current?.();
  }, [pathname]);

  useEffect(() => {
    const handleReset = () => {
      resetRef.current?.();
    };

    window.addEventListener("pageshow", handleReset);
    window.addEventListener("pagehide", handleReset);
    window.addEventListener("popstate", handleReset);
    return () => {
      window.removeEventListener("pageshow", handleReset);
      window.removeEventListener("pagehide", handleReset);
      window.removeEventListener("popstate", handleReset);
    };
  }, []);
}
