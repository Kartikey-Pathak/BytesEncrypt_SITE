"use client";

import { useEffect, useId, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "motion/react";
import { cn } from "@/utils/cn";

function GradientLayer({
  springX,
  springY,
  gradientColor,
  opacity,
  multiplier,
}) {
  const x = useTransform(springX, (val) => val * multiplier);
  const y = useTransform(springY, (val) => val * multiplier);
  const background = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, ${gradientColor} 0%, transparent 65%)`;

  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ background, opacity }}
    />
  );
}

export function NoiseBackground({
  children,
  className,
  containerClassName,
  gradientColors = [
    "rgb(255, 100, 150)",
    "rgb(100, 150, 255)",
    "rgb(255, 200, 100)",
  ],
  noiseIntensity = 0.2,
  speed = 0.1,
  backdropBlur = false,
  animating = true,
}) {
  const filterId = useId();
  const containerRef = useRef(null);
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const velocityRef = useRef({ vx: 0.45, vy: 0.35 });

  useEffect(() => {
    if (!animating) return;
    velocityRef.current = {
      vx: 0.45 * (speed / 0.1 || 1),
      vy: 0.35 * (speed / 0.1 || 1),
    };
  }, [animating, speed]);

  useAnimationFrame((_, delta) => {
    if (!animating) return;
    const step = Math.min(delta, 50) * 0.015;
    let nextX = x.get() + velocityRef.current.vx * step;
    let nextY = y.get() + velocityRef.current.vy * step;

    if (nextX >= 90 || nextX <= 10) {
      velocityRef.current.vx *= -1;
      nextX = Math.max(10, Math.min(90, nextX));
    }
    if (nextY >= 90 || nextY <= 10) {
      velocityRef.current.vy *= -1;
      nextY = Math.max(10, Math.min(90, nextY));
    }

    x.set(nextX);
    y.set(nextY);
  });

  const handleMouseMove = (event) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = ((event.clientX - rect.left) / rect.width) * 100;
    const relY = ((event.clientY - rect.top) / rect.height) * 100;
    x.set(relX);
    y.set(relY);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-neutral-200 p-2",
        "shadow-[0px_0.5px_1px_0px_var(--color-neutral-400)_inset,0px_1px_0px_0px_var(--color-neutral-100)]",
        containerClassName
      )}
    >
      {/* Moving gradient layers */}
      <GradientLayer
        springX={x}
        springY={y}
        gradientColor={gradientColors[0]}
        opacity={0.75}
        multiplier={1}
      />
      <GradientLayer
        springX={x}
        springY={y}
        gradientColor={gradientColors[1] || gradientColors[0]}
        opacity={0.65}
        multiplier={0.75}
      />
      <GradientLayer
        springX={x}
        springY={y}
        gradientColor={gradientColors[2] || gradientColors[0]}
        opacity={0.55}
        multiplier={1.15}
      />

      {/* Subtle noise grain overlay */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ opacity: noiseIntensity }}
        aria-hidden="true"
      >
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>

      {backdropBlur && (
        <div
          className="pointer-events-none absolute inset-0 backdrop-blur-md"
          aria-hidden="true"
        />
      )}

      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
}
