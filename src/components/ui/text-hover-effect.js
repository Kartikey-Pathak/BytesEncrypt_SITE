"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";

export function TextHoverEffect({ text, duration = 3.5 }) {
  const uid = useId();
  const gradientId = `textGradient-${uid}`;
  const maskGradientId = `revealMask-${uid}`;
  const maskId = `textMask-${uid}`;

  const svgRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (svgRef.current) {
      const svgRect = svgRef.current.getBoundingClientRect();
      if (svgRect.width > 0 && svgRect.height > 0) {
        const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
        const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
        setMaskPosition({
          cx: `${cxPercentage}%`,
          cy: `${cyPercentage}%`,
        });
      }
    }
  }, [cursor]);

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 720 120"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className="select-none w-full h-full cursor-default"
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="25%" stopColor="#818CF8" />
              <stop offset="50%" stopColor="#C084FC" />
              <stop offset="75%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#38BDF8" />
            </>
          )}
        </linearGradient>

        <radialGradient
          id={maskGradientId}
          gradientUnits="userSpaceOnUse"
          r="24%"
          cx={maskPosition.cx}
          cy={maskPosition.cy}
        >
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>

        <mask id={maskId}>
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill={`url(#${maskGradientId})`}
          />
        </mask>
      </defs>

      <text
        x="50%"
        y="56%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.6"
        fontSize="94"
        fontWeight="700"
        letterSpacing="-3"
        className="font-sans fill-transparent stroke-white/15 transition-opacity duration-300"
        style={{ opacity: hovered ? 0.85 : 0.35 }}
      >
        {text}
      </text>

      <motion.text
        x="50%"
        y="56%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.7"
        fontSize="94"
        fontWeight="700"
        letterSpacing="-3"
        className="font-sans fill-transparent stroke-white/20"
        initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
        whileInView={{ strokeDashoffset: 0, strokeDasharray: 1000 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration, ease: "easeInOut" }}
      >
        {text}
      </motion.text>

      <text
        x="50%"
        y="56%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.2"
        fontSize="94"
        fontWeight="700"
        letterSpacing="-3"
        mask={`url(#${maskId})`}
        className="font-sans fill-transparent"
      >
        {text}
      </text>
    </svg>
  );
}
