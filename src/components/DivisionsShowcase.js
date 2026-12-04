
"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Book02Icon,
  CloudServerIcon,
  Shield01Icon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_CARDS = [
  {
    id: "cyber-offensive",
    title: "Penetration Testing & Red Teaming",
    description:
      "Uncover exploitable weaknesses through manual security testing, realistic attack simulations, and AI penetration testing.",
    href: "/services/cyber-security",
    icon: Shield01Icon,
  },
  {
    id: "cyber-cloud",
    title: "Cloud Security & Compliance",
    description:
      "Strengthen AWS, Azure, and GCP environments with security assessments, ISO 27001 readiness, and security consulting.",
    href: "/services/cyber-security#cloud-security",
    icon: CloudServerIcon,
  },
  {
    id: "software-development",
    title: "Secure Software Development",
    description:
      "Build secure web and mobile applications, APIs, backend systems, and AI-powered solutions with security built in.",
    href: "/services/software-development",
    icon: SourceCodeIcon,
  },
  {
    id: "training",
    title: "Cybersecurity Training & Labs",
    description:
      "Develop practical security skills through ethical hacking, digital forensics, secure coding, and AI security workshops.",
    href: "/services/training",
    icon: Book02Icon,
  },
];

export default function DivisionsShowcase() {
  const bgRefs = useRef([]);
  const contentRefs = useRef([]);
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

  const handleEnter = (index) => {
    const bg = bgRefs.current[index];
    const content = contentRefs.current[index];
    if (!bg) return;

    gsap.killTweensOf([bg, content]);
    gsap.to(bg, {
      height: "100%",
      duration: 0.4,
      ease: "power3.out",
    });
    if (content) {
      gsap.to(content, {
        color: "#ffffff",
        duration: 0.3,
      });
    }
  };

  const handleLeave = (index) => {
    const bg = bgRefs.current[index];
    const content = contentRefs.current[index];
    if (!bg) return;

    gsap.killTweensOf([bg, content]);
    gsap.to(bg, {
      height: 0,
      duration: 0.4,
      ease: "power3.inOut",
    });
    if (content) {
      gsap.to(content, {
        color: "#081C44",
        duration: 0.3,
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

        {/* 4-Card Row with bottom-to-top GSAP cobalt fill on hover */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {FEATURED_CARDS.map((card, index) => (
            <Link
              key={card.id}
              href={card.href}
              onMouseEnter={() => handleEnter(index)}
              onMouseLeave={() => handleLeave(index)}
              className="group relative overflow-hidden rounded-xl p-7 flex flex-col justify-between bg-white text-[#081C44] border border-slate-100 shadow-[0_14px_45px_-12px_rgba(15,23,42,0.08)] hover:border-[#0B4FF0] hover:shadow-[0_24px_50px_-12px_rgba(11,79,240,0.45)] hover:-translate-y-1 transition-all duration-300"
            >
              <div
                ref={(el) => {
                  bgRefs.current[index] = el;
                }}
                aria-hidden="true"
                className="absolute left-0 bottom-0 w-full h-0 bg-gradient-to-br from-[#1261FF] to-[#0038C8] rounded-xl z-0 pointer-events-none"
              />

              <div
                ref={(el) => {
                  contentRefs.current[index] = el;
                }}
                className="relative z-10 flex flex-col justify-between flex-1"
              >
                <div>
                  <div className="h-11 w-11 rounded-lg flex items-center justify-center mb-6 bg-[#F0F5FF] text-[#0B4FF0] group-hover:bg-white/15 group-hover:text-white transition-colors duration-300">
                    <HugeiconsIcon
                      icon={card.icon}
                      size={22}
                      strokeWidth={1.8}
                    />
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#081C44] group-hover:text-white transition-colors duration-300">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#5D687D] group-hover:text-blue-100 transition-colors duration-300">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 group-hover:border-white/20 flex items-center justify-between text-xs font-semibold text-[#0B4FF0] group-hover:text-white transition-colors duration-300">
                  <span>Open Route</span>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={14}
                    strokeWidth={2}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
