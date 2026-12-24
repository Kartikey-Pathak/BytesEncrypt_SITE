"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Optimized responsive image wrapper using next/image (AVIF/WebP negotiation,
 * responsive srcset sizing, async decoding, and safe fallback on error).
 */
export default function SafeImage({
  src,
  fallbackSrc = "/about-practice.jpg",
  alt = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  quality = 85,
  preload = false,
  loading = "lazy",
  className = "object-cover object-center",
  fill = true,
  width,
  height,
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  const isSvg =
    typeof currentSrc === "string" &&
    currentSrc.toLowerCase().split("?")[0].endsWith(".svg");

  const sizeProps =
    fill || (!width && !height)
      ? { fill: true, sizes }
      : { width, height };

  const loadProps = preload ? { preload: true } : { loading };

  return (
    <Image
      src={currentSrc}
      alt={alt}
      quality={quality}
      decoding="async"
      unoptimized={isSvg}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
      className={className}
      {...sizeProps}
      {...loadProps}
    />
  );
}
