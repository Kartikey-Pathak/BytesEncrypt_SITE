"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/utils/cn";

export function ImagesBadge({
  text,
  images = [],
  className,
  folderSize = { width: 84, height: 84 },
  teaserImageSize = { width: 46, height: 34 },
  hoverImageSize = { width: 96, height: 70 },
  hoverSpread = 34,
  hoverTranslateY = -56,
  hoverRotation = 14,
  children,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const displayImages = images.slice(0, 3);

  const getCardTransform = (index, total) => {
    const mid = (total - 1) / 2;
    const offset = index - mid;

    if (isHovered) {
      return {
        x: offset * hoverSpread,
        y: hoverTranslateY - (offset === 0 ? 8 : 0),
        rotate: offset * hoverRotation,
        scale: 1,
        opacity: 1,
        width: hoverImageSize.width,
        height: hoverImageSize.height,
      };
    }

    return {
      x: offset * 7,
      y: -10 - (offset === 0 ? 4 : 0),
      rotate: offset * 6,
      scale: 0.92,
      opacity: 0.95,
      width: teaserImageSize.width,
      height: teaserImageSize.height,
    };
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsHovered((prev) => !prev)}
      className={cn(
        "relative inline-flex items-center gap-3 cursor-pointer select-none",
        className
      )}
    >
      <div
        className="relative flex items-center justify-center"
        style={{ width: folderSize.width, height: folderSize.height }}
      >
        {/* Fanned cybersecurity cards popping out from behind the logo */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center z-0">
          {displayImages.map((src, idx) => {
            const target = getCardTransform(idx, displayImages.length);
            return (
              <motion.div
                key={src + idx}
                animate={target}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  mass: 0.7,
                }}
                style={{ zIndex: idx === 1 ? 2 : 1 }}
                className="absolute overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-[0_12px_26px_-8px_rgba(15,23,42,0.35)]"
              >
                <img
                  src={src}
                  alt={`Bytes Encrypt security preview ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Front badge / logo */}
        <div className="relative z-10 flex items-center justify-center w-full h-full">
          {children ? (
            children
          ) : (
            <div className="w-full h-full rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 border border-amber-400/60 shadow-md" />
          )}
        </div>
      </div>

      {text && (
        <span className="text-sm font-medium text-slate-800">{text}</span>
      )}
    </div>
  );
}
