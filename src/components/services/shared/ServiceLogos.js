"use client";

import { useId } from "react";

/**
 * Bespoke architectural geometric marks for Bytes Encrypt service cards.
 * Each mark renders cleanly as a graphic icon and as a faint corner watermark.
 */

export function WebAppsLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <ellipse cx="16" cy="16" rx="5" ry="10.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M6.5 12.5H25.5M6.5 19.5H25.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="23.5" cy="8.5" r="2" fill="currentColor" />
    </svg>
  );
}

export function MobileEnclaveLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="8.5"
        y="4.5"
        width="15"
        height="23"
        rx="3.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M16 11L20.5 13.4V17.4C20.5 20.1 18.6 22.1 16 23C13.4 22.1 11.5 20.1 11.5 17.4V13.4L16 11Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path d="M14 8H18" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function ApiMeshLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="8.5" r="3.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="8.5" cy="21.5" r="3.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="23.5" cy="21.5" r="3.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M14.3 11.3L10.2 18.7M17.7 11.3L21.8 18.7M11.8 21.5H20.2"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="16" cy="17.2" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function AiGuardrailLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <polygon
        points="16,4.5 26,10.25 26,21.75 16,27.5 6,21.75 6,10.25"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M16 9.5L18 14L22.5 16L18 18L16 22.5L14 18L9.5 16L14 14L16 9.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloudTrustLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="12.5" r="5.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="12" cy="19.2" r="5.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="20" cy="19.2" r="5.2" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function HardeningCoreLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 4.5L25.5 8.8V16.2C25.5 21.8 21.4 26.2 16 27.6C10.6 26.2 6.5 21.8 6.5 16.2V8.8L16 4.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <rect
        x="12.2"
        y="12.2"
        width="7.6"
        height="7.6"
        rx="1.5"
        transform="rotate(45 16 16)"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <circle cx="16" cy="16" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function ForensicsTriadLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="16" cy="16" r="4.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M16 6V11.5M16 20.5V26M6 16H11.5M20.5 16H26"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BootcampReticleLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 6H6.5V10M22 6H25.5V10M10 26H6.5V22M22 26H25.5V22"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 12.5L15.7 16L12.2 19.5M16.8 19.5H20.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SecureSdlcLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M11 10.5L5.5 16L11 21.5M21 10.5L26.5 16L21 21.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon
        points="16,10.5 20.5,16 16,21.5 11.5,16"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CorporateRingLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="11" r="4.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="10.2" cy="20.5" r="4.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="21.8" cy="20.5" r="4.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M16 15.2V17.5M13.8 18.8L16 17.5L18.2 18.8"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OffensiveProbeLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <polygon
        points="16,5 25.5,10.5 25.5,21.5 16,27 6.5,21.5 6.5,10.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M16 5V12M16 20V27M6.5 10.5L12.5 14M19.5 18L25.5 21.5M25.5 10.5L19.5 14M12.5 18L6.5 21.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RadarSweepLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M16 16L23.4 8.6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="1.8" fill="currentColor" />
    </svg>
  );
}

export function ComplianceSealLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="7"
        y="5.5"
        width="18"
        height="21"
        rx="3"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M12.2 16.3L14.9 19L20.2 13.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 10H20.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SignalEnvelopeLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="5.5"
        y="8"
        width="21"
        height="16"
        rx="2.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M6.5 9.5L16 17L25.5 9.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="23.5" cy="8.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

/* --- Cyber Security Category & Service Marks (48x48 Duotone Graphics) --- */

export function OffensiveSecurityLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <path
          d="M15 30L34 11L39 9.5L37.5 14.5L18.5 33.5L15 30Z"
          fill="currentColor"
          fillOpacity="0.12"
        />
      )}
      {/* Foreground sword pointing top-right */}
      <path
        d="M15.2 29.8L34.2 10.8L39 9.5L37.7 14.3L18.7 33.3"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 27.5L20.5 35M16.7 31.3L10.5 37.5M9 36L12 39"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Background sword pointing top-left */}
      <path
        d="M20.5 23.5L10.5 13.5L9 9.5L13 11L23 21"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 29.5L29 32.5M29.5 26L32.5 29"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Bottom-right solid crosshair badge */}
      <circle
        cx="35.5"
        cy="35.5"
        r="8"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
      />
      <path
        d="M35.5 31.8V39.2M31.8 35.5H39.2"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloudShieldLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  const clipId = useId();

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <>
          <defs>
            <clipPath id={clipId}>
              <path d="M13 30.5H10.5C7.2 30.5 4.5 27.8 4.5 24.5C4.5 21.5 6.7 19 9.6 18.6C10.8 13.1 15.7 9 21.6 9C28 9 33.2 13.8 33.8 20C37.2 20.4 39.8 23.2 39.8 26.6C39.8 28.8 38.4 30.5 36.2 30.5H13Z" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <path
              d="M4.5 9H22V31H4.5V9Z"
              fill="currentColor"
              fillOpacity="0.1"
            />
            <path
              d="M3 16L18 1M3 22L24 1M3 28L25 6M5 32L25 12M11 32L25 18"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeOpacity="0.55"
            />
          </g>
        </>
      )}
      <path
        d="M13 30.5H10.5C7.2 30.5 4.5 27.8 4.5 24.5C4.5 21.5 6.7 19 9.6 18.6C10.8 13.1 15.7 9 21.6 9C28 9 33.2 13.8 33.8 20C37.2 20.4 39.8 23.2 39.8 26.6C39.8 28.8 38.4 30.5 36.2 30.5H34"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34.5 21.5L42.5 24.8V30.8C42.5 35.6 39.1 39.4 34.5 41C29.9 39.4 26.5 35.6 26.5 30.8V24.8L34.5 21.5Z"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
        strokeLinejoin="round"
      />
      <path
        d="M31.2 31.2L33.5 33.5L38 28.8"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloudLockLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <path
          d="M13 30H10.5C7.2 30 4.5 27.3 4.5 24C4.5 21 6.7 18.5 9.6 18.1C10.8 12.6 15.7 8.5 21.6 8.5C28 8.5 33.2 13.3 33.8 19.5C37.2 19.9 39.8 22.7 39.8 26.1C39.8 28.3 38.4 30 36.2 30H13Z"
          fill="currentColor"
          fillOpacity="0.11"
        />
      )}
      <path
        d="M13 30H10.5C7.2 30 4.5 27.3 4.5 24C4.5 21 6.7 18.5 9.6 18.1C10.8 12.6 15.7 8.5 21.6 8.5C28 8.5 33.2 13.3 33.8 19.5C37.2 19.9 39.8 22.7 39.8 26.1C39.8 28.3 38.4 30 36.2 30H34"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 14.5C17.8 12.8 20.1 12 22.5 12.2"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.8}
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
      {/* Padlock shackle */}
      {!watermark && (
        <path
          d="M31.2 26.5V23.2C31.2 20.4 33.4 18.2 36.2 18.2C39 18.2 41.2 20.4 41.2 23.2V26.5"
          className="stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
      )}
      <path
        d="M31.2 26.5V23.2C31.2 20.4 33.4 18.2 36.2 18.2C39 18.2 41.2 20.4 41.2 23.2V26.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Solid padlock body */}
      <rect
        x="28.2"
        y="26"
        width="16"
        height="13"
        rx="3"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
      />
      <circle
        cx="36.2"
        cy="31.3"
        r="1.5"
        fill={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "fill-white group-hover:fill-[#0B4FF0] transition-colors duration-300"
        }
      />
      <path
        d="M36.2 32.5V35.2"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SecurityConsultingLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <path
          d="M6.5 17.5C6.5 15.6 8.1 14 10 14H34C35.9 14 37.5 15.6 37.5 17.5V22.5H6.5V17.5Z"
          fill="currentColor"
          fillOpacity="0.12"
        />
      )}
      <path
        d="M27.5 36.5H10C8.1 36.5 6.5 34.9 6.5 33V17.5C6.5 15.6 8.1 14 10 14H34C35.9 14 37.5 15.6 37.5 17.5V22.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M16.5 14V10.5C16.5 9.1 17.6 8 19 8H25C26.4 8 27.5 9.1 27.5 10.5V14M6.5 22.5H25.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Solid shield badge */}
      <path
        d="M35 22.5L42.5 25.6V31.2C42.5 35.8 39.3 39.4 35 41C30.7 39.4 27.5 35.8 27.5 31.2V25.6L35 22.5Z"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
        strokeLinejoin="round"
      />
      <path
        d="M32 31.6L34.1 33.7L38.3 29.4"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SecurityAwarenessLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <>
          <circle cx="17.5" cy="14.5" r="5.2" fill="currentColor" fillOpacity="0.12" />
          <path
            d="M7 36C7 30.2 11.7 25.8 17.5 25.8C21.5 25.8 25 27.9 26.8 31.2V36H7Z"
            fill="currentColor"
            fillOpacity="0.1"
          />
        </>
      )}
      <circle cx="17.5" cy="14.5" r="5.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M7 36C7 30.2 11.7 25.8 17.5 25.8C19.8 25.8 22 26.5 23.8 27.7"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="30" cy="13" r="4" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M30 20.8C33.8 20.8 37.1 23 38.5 26.4"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M34.5 23.5L42 26.5V31.8C42 36.2 38.9 39.7 34.5 41.2C30.1 39.7 27 36.2 27 31.8V26.5L34.5 23.5Z"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
        strokeLinejoin="round"
      />
      <path
        d="M31.6 32.1L33.7 34.2L37.8 30"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PenTestBugLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  const clipId = useId();

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <>
          <defs>
            <clipPath id={clipId}>
              <path d="M23 14.5C18.3 14.5 14.5 18.3 14.5 23V28.5C14.5 33.2 18.3 37 23 37V14.5Z" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <rect
              x="14.5"
              y="14.5"
              width="8.5"
              height="22.5"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <path
              d="M12 20L24 8M12 25L24 13M12 30L24 18M12 35L24 23M12 40L24 28"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </g>
        </>
      )}
      <rect
        x="14.5"
        y="14.5"
        width="17"
        height="22.5"
        rx="8.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M15 21H31M23 21V37"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M19 14.5L15.5 9.5M27 14.5L30.5 9.5M14.5 20L8.5 16.5M31.5 20L37.5 16.5M14.5 26H7.5M31.5 26H38.5M15.2 32.5L9.5 36.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Solid exploit-verified probe badge */}
      <circle
        cx="35.5"
        cy="35.5"
        r="7.8"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
      />
      <path
        d="M32.4 35.7L34.6 37.9L38.9 33.4"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RedTeamTargetLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <circle
          cx="22"
          cy="26"
          r="15"
          fill="currentColor"
          fillOpacity="0.08"
        />
      )}
      <path
        d="M36.3 21.8A15 15 0 1 1 26.2 11.7"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M30.4 23.4A9 9 0 1 1 24.6 17.6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="22" cy="26" r="3.4" fill="currentColor" />
      {/* Precision dart arrow */}
      <path
        d="M22 26L39.5 8.5M34.5 7.5V13.5H40.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Solid strike badge */}
      <circle
        cx="37"
        cy="36"
        r="7.2"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
      />
      <path
        d="M37.8 32L34.5 36.2H37.2L36.2 40L39.5 35.8H36.8L37.8 32Z"
        fill={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "fill-white group-hover:fill-[#0B4FF0] transition-colors duration-300"
        }
      />
    </svg>
  );
}

export function VulnerabilityScanLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <path
          d="M24 24L35.3 12.7A16 16 0 0 1 40 24H24Z"
          fill="currentColor"
          fillOpacity="0.16"
        />
      )}
      <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="24" cy="24" r="9.5" stroke="currentColor" strokeWidth={strokeWidth * 0.85} />
      <path
        d="M24 8V13M24 35V40M8 24H13M35 24H40M24 24L35.3 12.7"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
      <circle cx="16.5" cy="17.5" r="1.8" fill="currentColor" />
      {/* Solid highlighted vulnerability alert badge */}
      <circle
        cx="35.5"
        cy="35.5"
        r="7.8"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
      />
      <path
        d="M35.5 32.2V36"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.2}
        strokeLinecap="round"
      />
      <circle
        cx="35.5"
        cy="38.5"
        r="1.15"
        fill={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "fill-white group-hover:fill-[#0B4FF0] transition-colors duration-300"
        }
      />
    </svg>
  );
}

export function AiPentestLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <rect
          x="12"
          y="12"
          width="22"
          height="22"
          rx="4"
          fill="currentColor"
          fillOpacity="0.11"
        />
      )}
      <rect
        x="12"
        y="12"
        width="22"
        height="22"
        rx="4"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M18.5 12V7.5M27.5 12V7.5M18.5 34V38.5M12 18.5H7.5M12 27.5H7.5M34 18.5H38.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M23 16.5L24.8 21.2L29.5 23L24.8 24.8L23 29.5L21.2 24.8L16.5 23L21.2 21.2L23 16.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.9}
        strokeLinejoin="round"
      />
      {/* Solid guardrail shield badge */}
      <path
        d="M35.5 25L42.5 27.8V32.8C42.5 36.8 39.6 40 35.5 41.4C31.4 40 28.5 36.8 28.5 32.8V27.8L35.5 25Z"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
        strokeLinejoin="round"
      />
      <path
        d="M32.8 33.2L34.7 35.1L38.5 31.2"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SecureCodeReviewLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <path
          d="M7 11.5C7 9.6 8.6 8 10.5 8H33.5C35.4 8 37 9.6 37 11.5V15H7V11.5Z"
          fill="currentColor"
          fillOpacity="0.12"
        />
      )}
      <path
        d="M27.5 37H10.5C8.6 37 7 35.4 7 33.5V11.5C7 9.6 8.6 8 10.5 8H33.5C35.4 8 37 9.6 37 11.5V22"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path d="M7 15H37" stroke="currentColor" strokeWidth={strokeWidth * 0.9} />
      <circle cx="11.2" cy="11.5" r="1.1" fill="currentColor" />
      <circle cx="14.8" cy="11.5" r="1.1" fill="currentColor" />
      <path
        d="M16 21.5L12 25.2L16 28.9M24 21.5L28 25.2L24 28.9M21.2 20.5L18.8 29.8"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Magnifier + solid verification circle */}
      <circle
        cx="34"
        cy="32"
        r="7.5"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
      />
      <path
        d="M39.5 37.5L43.5 41.5"
        stroke="currentColor"
        strokeWidth={strokeWidth * 1.15}
        strokeLinecap="round"
      />
      <path
        d="M31.2 32.1L33.2 34.1L37.1 30.1"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IsoComplianceLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <path
          d="M9 10.5C9 8.6 10.6 7 12.5 7H31.5C33.4 7 35 8.6 35 10.5V15H9V10.5Z"
          fill="currentColor"
          fillOpacity="0.12"
        />
      )}
      <path
        d="M27.5 38H12.5C10.6 38 9 36.4 9 34.5V10.5C9 8.6 10.6 7 12.5 7H31.5C33.4 7 35 8.6 35 10.5V22.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M14.5 14.5H29.5M14.5 21H26.5M14.5 27H22.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Certification seal + ribbon */}
      <path
        d="M32 35.5L30.5 42.5L35 40.2L39.5 42.5L38 35.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="35"
        cy="30"
        r="7.8"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
      />
      <path
        d="M32 30.1L34.1 32.2L38.3 27.9"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VirtualCisoLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <>
          <circle cx="19.5" cy="14.5" r="5.8" fill="currentColor" fillOpacity="0.12" />
          <path
            d="M8 38C8 31.4 13.1 26.5 19.5 26.5C23.5 26.5 27 28.5 29 31.6V38H8Z"
            fill="currentColor"
            fillOpacity="0.1"
          />
        </>
      )}
      <circle cx="19.5" cy="14.5" r="5.8" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M8 38C8 31.4 13.1 26.5 19.5 26.5C22.4 26.5 25 27.5 27 29.2"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Solid leadership shield badge */}
      <path
        d="M34.5 22.5L42.5 25.7V31.5C42.5 36.1 39.2 39.8 34.5 41.3C29.8 39.8 26.5 36.1 26.5 31.5V25.7L34.5 22.5Z"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
        strokeLinejoin="round"
      />
      <path
        d="M31.5 31.9L33.7 34.1L37.8 29.9"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LiveAttackDemoLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <rect
          x="10.5"
          y="10.5"
          width="25"
          height="16"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.1"
        />
      )}
      <rect
        x="7.5"
        y="7.5"
        width="31"
        height="22"
        rx="3"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <rect
        x="10.5"
        y="10.5"
        width="25"
        height="16"
        rx="1.5"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.72}
      />
      <path
        d="M4.5 29.5H41.5L39.7 33.8C39.3 34.8 38.3 35.5 37.2 35.5H8.8C7.7 35.5 6.7 34.8 6.3 33.8L4.5 29.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M19.5 32.5H26.5"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.9}
        strokeLinecap="round"
      />
      {/* Attack bolt inside screen */}
      <path
        d="M24 13L19.5 19H23.2L21.8 24.5L26.5 18.2H22.8L24 13Z"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.85}
        strokeLinejoin="round"
      />
      {/* Solid live indicator badge */}
      <circle
        cx="37"
        cy="31"
        r="7.8"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
      />
      <polygon
        points="35.2,27.8 35.2,34.2 40.2,31"
        fill={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "fill-white group-hover:fill-[#0B4FF0] transition-colors duration-300"
        }
      />
    </svg>
  );
}

export function PhishingHookLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <path
          d="M7 24L22.5 34L38 24V24.5C38 23.1 36.9 22 35.5 22H9.5C8.1 22 7 23.1 7 24.5V24Z"
          fill="currentColor"
          fillOpacity="0.14"
        />
      )}
      <rect
        x="7"
        y="22"
        width="31"
        height="18"
        rx="3"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M8.5 23.5L22.5 33L36.5 23.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Fishhook */}
      <circle cx="27" cy="8.5" r="2.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M27 10.7V16.8C27 19.8 24.6 21.8 21.8 21.8C19.1 21.8 17.2 19.8 17.2 17.2L19.8 18.8"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Solid alert badge */}
      <circle
        cx="37"
        cy="36"
        r="7.5"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
      />
      <path
        d="M37 32.5V36.4"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.2}
        strokeLinecap="round"
      />
      <circle
        cx="37"
        cy="39"
        r="1.1"
        fill={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "fill-white group-hover:fill-[#0B4FF0] transition-colors duration-300"
        }
      />
    </svg>
  );
}

export function InteractiveTrainingLogo({
  className = "h-12 w-12",
  strokeWidth = 2,
  watermark = false,
}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {!watermark && (
        <path
          d="M14 14.5H32C35.2 14.5 37.8 17 38.2 20.2L39.2 28C39.6 30.8 37.4 33 34.7 33C32.9 33 31.3 32 30.4 30.5L28.6 27.5H17.4L15.6 30.5C14.7 32 13.1 33 11.3 33C8.6 33 6.4 30.8 6.8 28L7.8 20.2C8.2 17 10.8 14.5 14 14.5Z"
          fill="currentColor"
          fillOpacity="0.1"
        />
      )}
      <path
        d="M14 14.5H32C35.2 14.5 37.8 17 38.2 20.2L39.2 28C39.6 30.8 37.4 33 34.7 33C32.9 33 31.3 32 30.4 30.5L28.6 27.5H17.4L15.6 30.5C14.7 32 13.1 33 11.3 33C8.6 33 6.4 30.8 6.8 28L7.8 20.2C8.2 17 10.8 14.5 14 14.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M13.5 21H18.5M16 18.5V23.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="29.5" cy="19.5" r="1.4" fill="currentColor" />
      <circle cx="32.5" cy="22.5" r="1.4" fill="currentColor" />
      {/* Solid achievement badge */}
      <circle
        cx="37"
        cy="34"
        r="7.8"
        fill={watermark ? "none" : "currentColor"}
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.4}
      />
      <path
        d="M33.8 34.1L36 36.3L40.3 31.9"
        stroke={watermark ? "currentColor" : undefined}
        className={
          watermark
            ? undefined
            : "stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        }
        strokeWidth={watermark ? strokeWidth : 2.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* --- Software Development & Training Card Marks --- */

export function SecureWebAppLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="4.5"
        y="6.5"
        width="23"
        height="19"
        rx="2.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path d="M4.5 11.5H27.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="7.8" cy="9" r="0.9" fill="currentColor" />
      <circle cx="10.6" cy="9" r="0.9" fill="currentColor" />
      <rect
        x="12.2"
        y="17.2"
        width="7.6"
        height="5.8"
        rx="1.4"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M13.8 17.2V15.4C13.8 14.2 14.8 13.2 16 13.2C17.2 13.2 18.2 14.2 18.2 15.4V17.2"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="16" cy="20.1" r="0.85" fill="currentColor" />
    </svg>
  );
}

export function ApiBackendLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 7.5C8.2 7.5 7.4 8.5 7.4 10.2V13.2C7.4 14.5 6.4 15.5 5 16C6.4 16.5 7.4 17.5 7.4 18.8V21.8C7.4 23.5 8.2 24.5 10 24.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 7.5C23.8 7.5 24.6 8.5 24.6 10.2V13.2C24.6 14.5 25.6 15.5 27 16C25.6 16.5 24.6 17.5 24.6 18.8V21.8C24.6 23.5 23.8 24.5 22 24.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 13.5H20M17.8 11.3L20 13.5L17.8 15.7M20 18.5H12M14.2 16.3L12 18.5L14.2 20.7"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AiLlmAppLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 7H25C26.4 7 27.5 8.1 27.5 9.5V20.5C27.5 21.9 26.4 23 25 23H13.5L8.5 26.8V23H7C5.6 23 4.5 21.9 4.5 20.5V9.5C4.5 8.1 5.6 7 7 7Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M14.5 10.5L15.7 13.8L19 15L15.7 16.2L14.5 19.5L13.3 16.2L10 15L13.3 13.8L14.5 10.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M21.5 10L22.1 11.4L23.5 12L22.1 12.6L21.5 14L20.9 12.6L19.5 12L20.9 11.4L21.5 10Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloudDevSecOpsLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M8.5 23C5.9 23 4 21 4 18.4C4 16.2 5.5 14.3 7.6 13.9C8.4 9.8 12 7 16.2 7C20.7 7 24.3 10.3 24.8 14.7C26.7 15.2 28 16.9 28 19C28 21.2 26.2 23 24 23H8.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M12.6 19C10.9 19 9.8 17.8 9.8 16.2C9.8 14.6 10.9 13.4 12.6 13.4C14.6 13.4 17.4 19 19.4 19C21.1 19 22.2 17.8 22.2 16.2C22.2 14.6 21.1 13.4 19.4 13.4C17.4 13.4 14.6 19 12.6 19Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WebRepairLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M25.5 13.5V8.5C25.5 7.4 24.6 6.5 23.5 6.5H6.5C5.4 6.5 4.5 7.4 4.5 8.5V21.5C4.5 22.6 5.4 23.5 6.5 23.5H13.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path d="M4.5 11H25.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="7.5" cy="8.8" r="0.85" fill="currentColor" />
      <circle cx="10.1" cy="8.8" r="0.85" fill="currentColor" />
      <path
        d="M8 15H15M8 18.5H12.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M24.2 14.8L22.2 16.8L23.8 18.4L25.8 16.4C26.7 17.7 26.5 19.5 25.4 20.6C24.4 21.6 23 21.9 21.8 21.4L18 25.2C17.3 25.9 16.2 25.9 15.5 25.2C14.8 24.5 14.8 23.4 15.5 22.7L19.3 18.9C18.8 17.7 19.1 16.3 20.1 15.3C21.2 14.2 23 14 24.2 14.8Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DigitalForensicsLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M7.5 19V14.5C7.5 9.8 11.3 6 16 6C20.7 6 24.5 9.8 24.5 14.5V18"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M10.5 22.5V14.5C10.5 11.5 13 9 16 9C19 9 21.5 11.5 21.5 14.5V21"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M13.5 24.8V14.5C13.5 13.1 14.6 12 16 12C17.4 12 18.5 13.1 18.5 14.5V23"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M16 15V25.8M7.5 22.2V23.5M24.5 21V22.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EthicalHackingTerminalLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="4.5"
        y="6.5"
        width="23"
        height="19"
        rx="2.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path d="M4.5 11.5H27.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="7.8" cy="9" r="0.9" fill="currentColor" />
      <circle cx="10.6" cy="9" r="0.9" fill="currentColor" />
      <path
        d="M9 15.5L12.5 18.3L9 21.1M14.8 21.1H20"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SecureCodingShieldLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 4.5L25.5 8.5V15.8C25.5 21.5 21.4 25.9 16 27.5C10.6 25.9 6.5 21.5 6.5 15.8V8.5L16 4.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M12.5 13.5L9.8 16L12.5 18.5M19.5 13.5L22.2 16L19.5 18.5M17 12.8L15 19.2"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AiSecurityShieldLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 4.5L25.5 8.5V15.8C25.5 21.5 21.4 25.9 16 27.5C10.6 25.9 6.5 21.5 6.5 15.8V8.5L16 4.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M16 10.5L17.4 14.6L21.5 16L17.4 17.4L16 21.5L14.6 17.4L10.5 16L14.6 14.6L16 10.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CorporateTrainingBoardLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M5 6.5H27" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path
        d="M6.5 6.5V20C6.5 21.1 7.4 22 8.5 22H23.5C24.6 22 25.5 21.1 25.5 20V6.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M16 22V27M11 26.5L14.5 22M21 26.5L17.5 22"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M16 9.8L20.2 11.5V14.6C20.2 17 18.4 18.9 16 19.7C13.6 18.9 11.8 17 11.8 14.6V11.5L16 9.8Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M14.3 14.7L15.5 15.9L17.9 13.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const SERVICE_LOGO_MAP = {
  globe: WebAppsLogo,
  mobile: MobileEnclaveLogo,
  code: ApiMeshLogo,
  cpu: AiGuardrailLogo,
  cloud: CloudTrustLogo,
  hardening: HardeningCoreLogo,
  shield: ForensicsTriadLogo,
  terminal: BootcampReticleLogo,
  book: SecureSdlcLogo,
  users: CorporateRingLogo,
  bug: PenTestBugLogo,
  target: RedTeamTargetLogo,
  radar: VulnerabilityScanLogo,
  fileCheck: IsoComplianceLogo,
  userShield: VirtualCisoLogo,
  mail: PhishingHookLogo,
  game: InteractiveTrainingLogo,
  "offensive-security": OffensiveSecurityLogo,
  "cloud-security": CloudShieldLogo,
  "cloud-security-service": CloudLockLogo,
  "security-consulting": SecurityConsultingLogo,
  "security-awareness": SecurityAwarenessLogo,
  "penetration-testing": PenTestBugLogo,
  "red-teaming": RedTeamTargetLogo,
  "vulnerability-scanning": VulnerabilityScanLogo,
  "ai-penetration-testing": AiPentestLogo,
  "secure-code-review": SecureCodeReviewLogo,
  "isms-iso-27001": IsoComplianceLogo,
  "virtual-ciso": VirtualCisoLogo,
  "live-attack-demonstration": LiveAttackDemoLogo,
  "phishing-simulation": PhishingHookLogo,
  "interactive-awareness-training": InteractiveTrainingLogo,
  "secure-web-applications": SecureWebAppLogo,
  "mobile-apps": MobileEnclaveLogo,
  "apis-and-backend-systems": ApiBackendLogo,
  "apis-backend-systems": ApiBackendLogo,
  "ai-and-llm-applications": AiLlmAppLogo,
  "ai-llm-applications": AiLlmAppLogo,
  "cloud-and-devsecops": CloudDevSecOpsLogo,
  "cloud-devsecops": CloudDevSecOpsLogo,
  "website-build-repair-hardening": WebRepairLogo,
  "cybersecurity-digital-forensics": DigitalForensicsLogo,
  "ethical-hacking-bootcamp": EthicalHackingTerminalLogo,
  "secure-coding-sdlc": SecureCodingShieldLogo,
  "secure-coding-secure-sdlc": SecureCodingShieldLogo,
  "ai-llm-security-workshop": AiSecurityShieldLogo,
  "corporate-security-programs": CorporateTrainingBoardLogo,
};

export function getServiceLogo(key, fallbackKey) {
  return SERVICE_LOGO_MAP[key] || SERVICE_LOGO_MAP[fallbackKey] || CloudTrustLogo;
}

export function CardArrowUpRight({ className = "h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M5.833 14.167L14.167 5.833M7.5 5.833H14.167V12.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
