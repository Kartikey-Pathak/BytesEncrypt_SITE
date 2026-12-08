/**
 * Bespoke architectural geometric marks for Bytes Encrypt service cards.
 * Each mark renders cleanly both inside the circular royal-blue badge and as
 * the oversized faint watermark on the bottom-right corner of the card.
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

/* --- Cyber Security Category & Service Marks --- */

export function OffensiveSecurityLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      {/* Foreground sword pointing top-right */}
      <path
        d="M10.6 19.6L22.6 7.6L25 7L24.4 9.4L12.4 21.4"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 18L14 23M11.5 20.5L7.5 24.5M6.5 23.5L8.5 25.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Background sword pointing top-left (broken cleanly behind foreground blade) */}
      <path
        d="M13.8 15.6L7.6 9.4L7 7L9.4 7.6L15.6 13.8"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.8 19.6L19.6 21.4M19.6 17.8L21.4 19.6M18 23L23 18M20.5 20.5L24.5 24.5M23.5 25.5L25.5 23.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloudShieldLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M9.5 21.5H7.8C5.7 21.5 4 19.8 4 17.7C4 15.8 5.4 14.2 7.2 13.9C7.9 10.2 11.1 7.5 15 7.5C19.1 7.5 22.5 10.6 22.9 14.6C25.2 14.8 27 16.7 27 19C27 20.4 26.3 21.5 25 21.5H22.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 14.5L21.2 16.7V20.5C21.2 23.5 19 25.8 16 26.8C13 25.8 10.8 23.5 10.8 20.5V16.7L16 14.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M13.8 20.5L15.4 22.1L18.4 19"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloudLockLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M9.5 21H7.8C5.7 21 4 19.3 4 17.2C4 15.3 5.4 13.7 7.2 13.4C7.9 9.7 11.1 7 15 7C19.1 7 22.5 10.1 22.9 14.1C25.2 14.3 27 16.2 27 18.5C27 19.9 26.3 21 25 21H22"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="12"
        y="18.5"
        width="8"
        height="6.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M13.5 18.5V16.3C13.5 14.9 14.6 13.8 16 13.8C17.4 13.8 18.5 14.9 18.5 16.3V18.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="16" cy="21.7" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function SecurityConsultingLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="5"
        y="10.5"
        width="22"
        height="15.5"
        rx="2.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M12 10.5V8C12 7.2 12.7 6.5 13.5 6.5H18.5C19.3 6.5 20 7.2 20 8V10.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M5 15.5H11.5M20.5 15.5H27"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M16 13.8L20.2 15.5V18.6C20.2 21 18.4 22.9 16 23.7C13.6 22.9 11.8 21 11.8 18.6V15.5L16 13.8Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SecurityAwarenessLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="11" r="3.2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M5.5 24.5C5.5 20.8 8.4 18.2 12 18.2C13.2 18.2 14.3 18.5 15.2 19"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="20.5" cy="10" r="2.6" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M20.5 15.2C23 15.2 25.1 16.7 25.9 18.9"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M21.5 17.5L26 19.3V22.4C26 24.8 24.1 26.7 21.5 27.5C18.9 26.7 17 24.8 17 22.4V19.3L21.5 17.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M19.8 22.3L21.1 23.6L23.5 21.1"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PenTestBugLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="10.5"
        y="10.5"
        width="11"
        height="14.5"
        rx="5.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M11 14.5H21M16 14.5V25"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M13.5 10.5L11.5 7.5M18.5 10.5L20.5 7.5M10.5 13.5L6.8 11.5M21.5 13.5L25.2 11.5M10.5 17.5H6M21.5 17.5H26M10.8 21.5L7.2 24M21.2 21.5L24.8 24"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RedTeamTargetLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M25.4 13.4A10 10 0 1 1 18.6 6.6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M21.2 14.2A5.5 5.5 0 1 1 17.8 10.8"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="1.8" fill="currentColor" />
      <path
        d="M16 16L26.5 5.5M23.5 5V8.5H27"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VulnerabilityScanLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="16" cy="16" r="5.8" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M16 5.5V8.5M16 23.5V26.5M5.5 16H8.5M23.5 16H26.5M16 16L23.4 8.6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" />
      <circle cx="20.2" cy="19.5" r="1.7" fill="currentColor" />
      <circle cx="11.5" cy="12" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function AiPentestLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="8.5"
        y="8.5"
        width="15"
        height="15"
        rx="3"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M13 8.5V5.5M19 8.5V5.5M13 23.5V26.5M19 23.5V26.5M8.5 13H5.5M8.5 19H5.5M23.5 13H26.5M23.5 19H26.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M16 11.5L17.2 14.8L20.5 16L17.2 17.2L16 20.5L14.8 17.2L11.5 16L14.8 14.8L16 11.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SecureCodeReviewLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="14.5" cy="14.5" r="9" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M21 21L26.5 26.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M11.6 12.2L9.2 14.5L11.6 16.8M17.4 12.2L19.8 14.5L17.4 16.8M15.3 11.6L13.7 17.4"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IsoComplianceLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M8.5 5.5H23.5C24.6 5.5 25.5 6.4 25.5 7.5V20.5C25.5 21.6 24.6 22.5 23.5 22.5H19.5M12.5 22.5H8.5C7.4 22.5 6.5 21.6 6.5 20.5V7.5C6.5 6.4 7.4 5.5 8.5 5.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M10.5 10H21.5M10.5 13.5H18"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="16" cy="20.5" r="3.8" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M14.3 20.5L15.5 21.7L17.9 19.3M14.2 23.8L13.5 27.2L16 26L18.5 27.2L17.8 23.8"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VirtualCisoLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="13" cy="10.5" r="3.8" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M5.5 25C5.5 20.6 8.8 17.5 13 17.5C14.5 17.5 15.8 17.9 17 18.6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M22 15.5L27 17.5V21.2C27 24 24.9 26.3 22 27.2C19.1 26.3 17 24 17 21.2V17.5L22 15.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M20.2 21.3L21.5 22.6L24 20"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LiveAttackDemoLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="6.5"
        y="7"
        width="19"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M6.5 20L4.2 24H27.8L25.5 20"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.8 9.8L13.5 13.8H16.3L15.2 17.2L18.5 13.2H15.7L16.8 9.8Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <circle cx="22.2" cy="10.2" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function PhishingHookLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="5.5"
        y="16"
        width="21"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M6.5 17L16 22.5L25.5 17"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19" cy="6.2" r="1.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <path
        d="M19 7.7V11.6C19 13.5 17.4 14.8 15.5 14.8C13.7 14.8 12.5 13.5 12.5 11.8L14.2 12.8"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InteractiveTrainingLogo({ className = "h-6 w-6", strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M9.5 10.5H22.5C24.7 10.5 26.5 12.2 26.8 14.4L27.5 19.6C27.8 21.5 26.3 23 24.5 23C23.3 23 22.2 22.3 21.6 21.3L20.4 19.2H11.6L10.4 21.3C9.8 22.3 8.7 23 7.5 23C5.7 23 4.2 21.5 4.5 19.6L5.2 14.4C5.5 12.2 7.3 10.5 9.5 10.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d="M9.2 15H12.4M10.8 13.4V16.6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="20.2" cy="14" r="1" fill="currentColor" />
      <circle cx="22.4" cy="16" r="1" fill="currentColor" />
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
