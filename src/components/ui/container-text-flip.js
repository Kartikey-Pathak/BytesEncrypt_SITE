"use client";

import { useState, useEffect } from "react";
import { cn } from "@/utils/cn";

export function ContainerTextFlip({
  words = ["Penetration testing", "Security-first software", "Live-lab training"],
  typingSpeed = 60,
  deletingSpeed = 30,
  pauseDuration = 2000,
  className,
  textClassName,
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timer;

    if (!deleting && displayed.length < current.length) {
      timer = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, typingSpeed);
    } else if (!deleting && displayed.length === current.length) {
      timer = setTimeout(() => {
        setDeleting(true);
      }, pauseDuration);
    } else if (deleting && displayed.length > 0) {
      timer = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, deletingSpeed);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [displayed, deleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={cn("inline", className)}>
      <span className={cn(textClassName)}>{displayed}</span>
      <span
        className="inline-block w-[2px] h-[1em] bg-indigo-600 ml-0.5 align-middle animate-pulse"
        aria-hidden="true"
      />
    </span>
  );
}
