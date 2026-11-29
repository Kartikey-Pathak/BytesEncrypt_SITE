"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { cn } from "@/utils/cn";

const DEFAULT_CHARSET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[];:,.<>/?";

function generateGibberish(char, charset) {
  if (char === " ") return " ";
  return charset.charAt(Math.floor(Math.random() * charset.length));
}

export function EncryptedText({
  text,
  className,
  revealDelayMs = 50,
  charset = DEFAULT_CHARSET,
  flipDelayMs = 50,
  encryptedClassName = "text-neutral-500",
  revealedClassName = "text-black",
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [revealCount, setRevealCount] = useState(text.length);
  const [scrambleChars, setScrambleChars] = useState(() => text.split(""));
  const [hasAnimated, setHasAnimated] = useState(false);

  const startTimeRef = useRef(0);
  const lastFlipTimeRef = useRef(0);
  const frameRef = useRef(0);

  useEffect(() => {
    if (!isInView || hasAnimated) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setRevealCount(text.length);
      setHasAnimated(true);
      return;
    }

    setRevealCount(0);
    setScrambleChars(
      text.split("").map((ch) => generateGibberish(ch, charset))
    );
    startTimeRef.current = performance.now();
    lastFlipTimeRef.current = performance.now();

    const step = (now) => {
      const elapsed = now - startTimeRef.current;
      const nextReveal = Math.min(
        text.length,
        Math.floor(elapsed / Math.max(1, revealDelayMs))
      );

      setRevealCount(nextReveal);

      if (nextReveal < text.length) {
        if (now - lastFlipTimeRef.current >= flipDelayMs) {
          lastFlipTimeRef.current = now;
          setScrambleChars(
            text.split("").map((ch, idx) =>
              idx < nextReveal ? ch : generateGibberish(ch, charset)
            )
          );
        }
        frameRef.current = requestAnimationFrame(step);
      } else {
        setScrambleChars(text.split(""));
        setHasAnimated(true);
      }
    };

    frameRef.current = requestAnimationFrame(step);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [isInView, hasAnimated, text, revealDelayMs, flipDelayMs, charset]);

  return (
    <span ref={ref} className={cn("inline-block", className)} aria-label={text}>
      {text.split("").map((char, index) => {
        const isRevealed = index < revealCount;
        const displayChar = isRevealed
          ? char
          : scrambleChars[index] ?? char;

        return (
          <span
            key={index}
            className={isRevealed ? revealedClassName : encryptedClassName}
          >
            {displayChar}
          </span>
        );
      })}
    </span>
  );
}
