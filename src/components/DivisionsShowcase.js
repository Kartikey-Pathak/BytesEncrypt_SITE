
"use client";

import { useId, useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { useHoverResetOnNavigate } from "@/lib/animations";
import { CardArrowUpRight } from "@/components/services/shared/ServiceLogos";
import { CYBER_CARD_THEMES } from "@/components/services/cyber-security/cyberCardThemes";

gsap.registerPlugin(ScrollTrigger);

function CyberSecurityGraphicIcon({ className = "h-12 w-12" }) {
  const clipId = useId();

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <path d="M23 5L9 10.8V22.4C9 31.5 15 38.8 23 42V5Z" />
        </clipPath>
      </defs>

      {/* Left-half tint & diagonal hatch shading */}
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M23 5L9 10.8V22.4C9 31.5 15 38.8 23 42V5Z"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M7 13L25 -5M7 18L25 0M7 23L25 5M7 28L25 10M7 33L25 15M7 38L25 20M7 43L25 25M11 45L25 31"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </g>

      {/* Shield outline & center spine */}
      <path
        d="M23 5L37 10.8V22.4C37 31.5 31 38.8 23 42C15 38.8 9 31.5 9 22.4V10.8L23 5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M23 5V42" stroke="currentColor" strokeWidth="1.75" />

      {/* Solid accent verification badge */}
      <circle
        cx="34.5"
        cy="34.5"
        r="8.5"
        fill="currentColor"
        className="stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        strokeWidth="2.5"
      />
      <path
        d="M31 34.7L33.4 37.1L38.2 32.1"
        className="stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SoftwareDevGraphicIcon({ className = "h-12 w-12" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {/* Header soft tint */}
      <path
        d="M5 11.5C5 9.6 6.6 8 8.5 8H34.5C36.4 8 38 9.6 38 11.5V15H5V11.5Z"
        fill="currentColor"
        fillOpacity="0.12"
      />

      {/* Code window frame */}
      <rect
        x="5"
        y="8"
        width="33"
        height="25"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M5 15H38" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="9.5" cy="11.5" r="1.1" fill="currentColor" />
      <circle cx="13.2" cy="11.5" r="1.1" fill="currentColor" />
      <circle cx="16.9" cy="11.5" r="1.1" fill="currentColor" />

      {/* Code brackets </> */}
      <path
        d="M14.5 20.5L10.8 24L14.5 27.5M23.5 20.5L27.2 24L23.5 27.5M20.2 19.5L17.8 28.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Padlock shackle halo & stroke */}
      <path
        d="M31.5 26.5V23.2C31.5 20.4 33.7 18.2 36.5 18.2C39.3 18.2 41.5 20.4 41.5 23.2V26.5"
        className="stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M31.5 26.5V23.2C31.5 20.4 33.7 18.2 36.5 18.2C39.3 18.2 41.5 20.4 41.5 23.2V26.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Solid security padlock with cutout keyhole */}
      <rect
        x="28.5"
        y="26"
        width="16"
        height="13"
        rx="3"
        fill="currentColor"
        className="stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        strokeWidth="2.5"
      />
      <circle
        cx="36.5"
        cy="31.3"
        r="1.6"
        className="fill-white group-hover:fill-[#0B4FF0] transition-colors duration-300"
      />
      <path
        d="M36.5 32.5V35.2"
        className="stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TrainingGraphicIcon({ className = "h-12 w-12" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      {/* Inner lab screen soft tint */}
      <rect
        x="10.5"
        y="10.5"
        width="25"
        height="16"
        rx="1.5"
        fill="currentColor"
        fillOpacity="0.1"
      />

      {/* Dual-bezel lab laptop */}
      <rect
        x="7.5"
        y="7.5"
        width="31"
        height="22"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="10.5"
        y="10.5"
        width="25"
        height="16"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M4.5 29.5H41.5L39.7 33.8C39.3 34.8 38.3 35.5 37.2 35.5H8.8C7.7 35.5 6.7 34.8 6.3 33.8L4.5 29.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 32.5H26.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Live terminal prompt >_ */}
      <path
        d="M14 13.5H21.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      <path
        d="M14 16.5L17.5 19.5L14 22.5M19.5 22.5H24.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Solid completion badge */}
      <circle
        cx="37"
        cy="31"
        r="8"
        fill="currentColor"
        className="stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        strokeWidth="2.5"
      />
      <path
        d="M33.6 31.2L35.9 33.5L40.5 28.7"
        className="stroke-white group-hover:stroke-[#0B4FF0] transition-colors duration-300"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const FEATURED_CARDS = [
  {
    id: "cyber-security",
    title: "Cyber Security",
    theme: "indigo",
    image: "/cyberhome.jpg",
    imageAlt: "Offensive security testing and cybersecurity operations",
    description:
      "Uncover exploitable weaknesses through penetration testing, red teaming, AI security, cloud hardening, ISO 27001 consulting, and awareness.",
    href: "/services/cyber-security",
    Icon: CyberSecurityGraphicIcon,
  },
  {
    id: "software-development",
    title: "Software Development",
    theme: "sky",
    image: "/SDhome.webp",
    imageAlt: "Security-first web, mobile, and API software engineering",
    description:
      "Build secure web and mobile applications, APIs, backend systems, AI/LLM solutions, and DevSecOps pipelines with security built in.",
    href: "/software-development",
    Icon: SoftwareDevGraphicIcon,
  },
  {
    id: "training",
    title: "Training",
    theme: "peach",
    image: "/trainingHome.jpg",
    imageAlt: "Hands-on cybersecurity workshops and live training labs",
    description:
      "Develop practical security skills through live-lab digital forensics, ethical hacking bootcamps, secure coding, and AI security workshops.",
    href: "/training",
    Icon: TrainingGraphicIcon,
  },
];

export default function DivisionsShowcase() {
  const bgRefs = useRef([]);
  const titleRefs = useRef([]);
  const descRefs = useRef([]);
  const arrowRefs = useRef([]);
  const footerRefs = useRef([]);
  const headingRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current.children, {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const resetCard = (index) => {
    const targets = [
      bgRefs.current[index],
      titleRefs.current[index],
      descRefs.current[index],
      arrowRefs.current[index],
      footerRefs.current[index],
    ].filter(Boolean);

    gsap.killTweensOf(targets);

    if (bgRefs.current[index]) {
      gsap.set(bgRefs.current[index], { height: 0 });
    }
    gsap.set(
      [
        titleRefs.current[index],
        descRefs.current[index],
        arrowRefs.current[index],
        footerRefs.current[index],
      ].filter(Boolean),
      { clearProps: "color,backgroundColor,borderColor,transform" }
    );
  };

  useHoverResetOnNavigate(() => {
    FEATURED_CARDS.forEach((_, idx) => resetCard(idx));
  });

  const handleEnter = (index) => {
    const bg = bgRefs.current[index];
    if (!bg) return;
    const card = FEATURED_CARDS[index];
    const palette = CYBER_CARD_THEMES[card.theme] || CYBER_CARD_THEMES.sky;

    gsap.killTweensOf(
      [
        bg,
        titleRefs.current[index],
        descRefs.current[index],
        arrowRefs.current[index],
        footerRefs.current[index],
      ].filter(Boolean)
    );

    gsap.to(bg, {
      height: "100%",
      duration: 0.4,
      ease: "power3.out",
    });
    if (titleRefs.current[index]) {
      gsap.to(titleRefs.current[index], {
        color: "#ffffff",
        duration: 0.3,
        ease: "power2.out",
      });
    }
    if (descRefs.current[index]) {
      gsap.to(descRefs.current[index], {
        color: "rgba(255, 255, 255, 0.9)",
        duration: 0.3,
        ease: "power2.out",
      });
    }
    if (footerRefs.current[index]) {
      gsap.to(footerRefs.current[index], {
        color: "#ffffff",
        duration: 0.3,
        ease: "power2.out",
      });
    }
    if (arrowRefs.current[index]) {
      gsap.to(arrowRefs.current[index], {
        backgroundColor: "#ffffff",
        borderColor: "#ffffff",
        color: palette.accent,
        scale: 1.06,
        duration: 0.35,
        ease: "power3.out",
      });
    }
  };

  const handleLeave = (index) => {
    const bg = bgRefs.current[index];
    if (!bg) return;
    const card = FEATURED_CARDS[index];
    const palette = CYBER_CARD_THEMES[card.theme] || CYBER_CARD_THEMES.sky;

    gsap.killTweensOf(
      [
        bg,
        titleRefs.current[index],
        descRefs.current[index],
        arrowRefs.current[index],
        footerRefs.current[index],
      ].filter(Boolean)
    );

    gsap.to(bg, {
      height: 0,
      duration: 0.38,
      ease: "power3.out",
    });
    if (titleRefs.current[index]) {
      gsap.to(titleRefs.current[index], {
        color: "#081C44",
        duration: 0.3,
        ease: "power2.out",
      });
    }
    if (descRefs.current[index]) {
      gsap.to(descRefs.current[index], {
        color: palette.descColor,
        duration: 0.3,
        ease: "power2.out",
      });
    }
    if (footerRefs.current[index]) {
      gsap.to(footerRefs.current[index], {
        color: palette.accent,
        duration: 0.3,
        ease: "power2.out",
      });
    }
    if (arrowRefs.current[index]) {
      gsap.to(arrowRefs.current[index], {
        backgroundColor: "#ffffff",
        borderColor: "rgba(8, 28, 68, 0.1)",
        color: "#081C44",
        scale: 1,
        duration: 0.35,
        ease: "power3.out",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="bg-gradient-to-b from-[#F8FAFF] to-white py-20 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headingRef}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="font-display text-3xl sm:text-[2.45rem] font-extrabold tracking-[-0.025em] text-[#081C44]">
            Security Services Built for Real-World Risks
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5D687D]">
            From identifying vulnerabilities to engineering secure
            digital products and developing practical security skills,
            explore how Bytes Encrypt helps protect what matters.
          </p>
        </div>

        {/* 3-Card Row with pastel surfaces, service visuals, and bottom-to-top GSAP fill on hover */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {FEATURED_CARDS.map((card, index) => {
            const CardGraphic = card.Icon;
            const palette =
              CYBER_CARD_THEMES[card.theme] || CYBER_CARD_THEMES.sky;
            return (
              <Link
                key={card.id}
                href={card.href}
                onClick={(e) => {
                  resetCard(index);
                  e.currentTarget.blur();
                }}
                onMouseEnter={() => handleEnter(index)}
                onMouseLeave={() => handleLeave(index)}
                className={`group relative border overflow-hidden rounded-2xl p-7 flex flex-col justify-between text-[#081C44] shadow-[0_14px_40px_-14px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4FF0] ${palette.cardClass}`}
              >
                <div
                  ref={(el) => {
                    bgRefs.current[index] = el;
                  }}
                  aria-hidden="true"
                  className={`absolute left-0 bottom-0 w-full h-0 bg-gradient-to-br ${palette.hoverGrad} rounded-2xl z-0 pointer-events-none`}
                />

                {/* Subtle corner graphic watermark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 -right-4 text-[#081C44]/[0.05] group-hover:text-white/[0.14] transition-colors duration-300"
                >
                  <CardGraphic className="h-28 w-28" />
                </div>

                <div className="relative z-10 w-full">
                  <div className="flex items-start justify-between gap-4 pb-2">
                    <h3
                      ref={(el) => {
                        titleRefs.current[index] = el;
                      }}
                      className="font-display text-lg sm:text-[19px] font-bold text-[#081C44] leading-[1.3] tracking-[-0.015em]"
                    >
                      {card.title}
                    </h3>

                    <span
                      ref={(el) => {
                        arrowRefs.current[index] = el;
                      }}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#081C44]/10 bg-white text-[#081C44] shadow-xs"
                    >
                      <CardArrowUpRight />
                    </span>
                  </div>

                  <p
                    ref={(el) => {
                      descRefs.current[index] = el;
                    }}
                    className="mt-3 text-[13px] sm:text-sm leading-[1.6] text-[#435066]"
                  >
                    {card.description}
                  </p>
                </div>

                <div className="relative z-10 w-full mt-6">
                  <div className="overflow-hidden rounded-xl border border-black/[0.06] bg-white/75 aspect-[16/9]">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/about-practice.jpg";
                      }}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div
                    ref={(el) => {
                      footerRefs.current[index] = el;
                    }}
                    className={`mt-4 flex items-center justify-between text-xs font-semibold transition-colors duration-300 ${palette.categoryClass}`}
                  >
                    <span>Explore Services</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={14}
                      strokeWidth={2}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
