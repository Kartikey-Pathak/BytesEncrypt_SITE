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
  bug: OffensiveProbeLogo,
  target: ForensicsTriadLogo,
  radar: RadarSweepLogo,
  fileCheck: ComplianceSealLogo,
  userShield: HardeningCoreLogo,
  mail: SignalEnvelopeLogo,
  game: ApiMeshLogo,
  "offensive-security": OffensiveProbeLogo,
  "cloud-security": CloudTrustLogo,
  "security-consulting": ComplianceSealLogo,
  "security-awareness": CorporateRingLogo,
};

export function getServiceLogo(key) {
  return SERVICE_LOGO_MAP[key] || CloudTrustLogo;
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
