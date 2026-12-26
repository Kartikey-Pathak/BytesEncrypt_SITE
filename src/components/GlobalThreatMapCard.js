"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Globe02Icon } from "@hugeicons/core-free-icons";

export default function GlobalThreatMapCard() {
  const imgRef = useRef(null);
  const [src, setSrc] = useState("/api/threat-map");
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, [src]);

  const handleImageError = () => {
    if (src !== "/threat-map.svg") {
      setSrc("/threat-map.svg");
      return;
    }
    setImgError(true);
  };

  return (
    <div className="w-full h-full flex flex-col rounded-2xl border border-[#E6ECF5] bg-[#F8FBFF] shadow-[0_24px_65px_-18px_rgba(8,28,68,0.16)] overflow-hidden">
      <div className="relative w-full flex-1 aspect-[2000/1280] lg:aspect-auto lg:min-h-[470px] bg-[#F8FBFF] overflow-hidden flex items-center justify-center">
        {!imgLoaded && !imgError && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#F5F8FD] animate-pulse"
          />
        )}

        {imgError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#F8FBFF]">
            <HugeiconsIcon
              icon={Globe02Icon}
              size={32}
              strokeWidth={1.5}
              className="text-[#0B4FF0]/60 mb-2"
            />
            <p className="font-display text-sm font-bold text-[#081C44]">
              Threat Intelligence Map Unavailable
            </p>
            <p className="mt-1 text-xs text-[#5D687D] max-w-xs">
              The scheduled telemetry SVG could not be loaded. Run the workflow
              to regenerate the map.
            </p>
          </div>
        ) : (
          <img
            ref={imgRef}
            src={src}
            alt="Global Cyber Threat Intelligence Map displaying live threat origins and recent observations"
            onLoad={() => setImgLoaded(true)}
            onError={handleImageError}
            className={`w-full h-full object-contain transition-opacity duration-300 select-none ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
    </div>
  );
}
