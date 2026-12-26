"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book02Icon,
  Shield01Icon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons";
import { ImagesBadge } from "@/components/ui/images-badge";
import { SERVICE_PATHWAYS } from "@/data/services";

const HUB_PREVIEW_IMAGES = [
  "/marquee/pentest.svg",
  "/marquee/ai-pentest.svg",
  "/marquee/forensics-lab.svg",
];

gsap.registerPlugin(ScrollTrigger);

const PATHWAY_ICONS = {
  "cyber-security": Shield01Icon,
  "software-development": SourceCodeIcon,
  training: Book02Icon,
};

const FALLBACK_PATHS = [
  "M 118 160 C 235 160, 245 48, 365 48",
  "M 118 160 C 235 160, 245 160, 365 160",
  "M 118 160 C 235 160, 245 272, 365 272",
];

export function ServicesPathways({ onSelectPillar }) {
  const sectionRef = useRef(null);
  const diagramRef = useRef(null);
  const hubRef = useRef(null);
  const iconBoxRefs = useRef([]);
  const desktopPathRefs = useRef([]);
  const serviceRowRefs = useRef([]);
  const mobileStemRef = useRef(null);

  const [svgPaths, setSvgPaths] = useState(FALLBACK_PATHS);
  const [svgSize, setSvgSize] = useState({ width: 520, height: 320 });
  const [hoveredId, setHoveredId] = useState(null);

  const computeConnectorPaths = useCallback(() => {
    const diagram = diagramRef.current;
    const hub = hubRef.current;
    if (!diagram || !hub) return;

    const diagramRect = diagram.getBoundingClientRect();
    if (diagramRect.width === 0 || diagramRect.height === 0) return;

    const hubRect = hub.getBoundingClientRect();
    const startX = hubRect.right - diagramRect.left + 10;
    const startY = hubRect.top - diagramRect.top + hubRect.height / 2;

    const nextPaths = SERVICE_PATHWAYS.map((_, index) => {
      const target = iconBoxRefs.current[index];
      if (!target) return FALLBACK_PATHS[index];

      const targetRect = target.getBoundingClientRect();
      const endX = targetRect.left - diagramRect.left - 10;
      const endY = targetRect.top - diagramRect.top + targetRect.height / 2;
      const dx = Math.max(endX - startX, 32);

      const cp1x = startX + dx * 0.48;
      const cp2x = startX + dx * 0.52;

      return `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1x.toFixed(1)} ${startY.toFixed(1)}, ${cp2x.toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
    });

    const nextWidth = Math.round(diagramRect.width);
    const nextHeight = Math.round(diagramRect.height);

    setSvgSize((prev) =>
      prev.width === nextWidth && prev.height === nextHeight
        ? prev
        : { width: nextWidth, height: nextHeight }
    );
    setSvgPaths((prev) =>
      prev.every((p, i) => p === nextPaths[i]) ? prev : nextPaths
    );
  }, []);

  useLayoutEffect(() => {
    computeConnectorPaths();

    const diagram = diagramRef.current;
    if (!diagram || typeof ResizeObserver === "undefined") return;

    let rafId = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeConnectorPaths);
    });
    observer.observe(diagram);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [computeConnectorPaths]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const hub = hubRef.current;
      const paths = desktopPathRefs.current.filter(Boolean);
      const rows = serviceRowRefs.current.filter(Boolean);

      if (hub) {
        gsap.set(hub, { opacity: 0, scale: 0.92 });
      }

      paths.forEach((pathEl) => {
        const length = pathEl.getTotalLength();
        gsap.set(pathEl, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      if (mobileStemRef.current) {
        const stemLength = mobileStemRef.current.getTotalLength();
        gsap.set(mobileStemRef.current, {
          strokeDasharray: stemLength,
          strokeDashoffset: stemLength,
        });
      }

      if (rows.length > 0) {
        gsap.set(rows, { opacity: 0, x: 14 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });

      if (hub) {
        tl.to(hub, {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      if (paths.length > 0) {
        tl.to(
          paths,
          {
            strokeDashoffset: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.inOut",
            clearProps: "strokeDasharray,strokeDashoffset",
          },
          "-=0.2"
        );
      }

      if (mobileStemRef.current) {
        tl.to(
          mobileStemRef.current,
          {
            strokeDashoffset: 0,
            duration: 0.65,
            ease: "power2.inOut",
            clearProps: "strokeDasharray,strokeDashoffset",
          },
          "<"
        );
      }

      if (rows.length > 0) {
        tl.to(
          rows,
          {
            opacity: 1,
            x: 0,
            duration: 0.48,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.3"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelect = (pathway) => {
    if (onSelectPillar && pathway.pillarId) {
      onSelectPillar(pathway.pillarId);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="pathways"
      aria-labelledby="services-pathways-eyebrow"
      className="relative w-full overflow-x-hidden bg-white py-14 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="relative mx-auto max-w-5xl">
        {/* Eyebrow heading */}
        <p
          id="services-pathways-eyebrow"
          className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600"
        >
          Paths that open up
        </p>

        {/* Desktop & Tablet Horizontal Branching Diagram */}
        <div
          ref={diagramRef}
          className="relative mt-10 lg:mt-12 hidden md:grid md:grid-cols-[140px_minmax(72px,1fr)_minmax(290px,380px)] lg:grid-cols-[184px_minmax(130px,1fr)_450px] items-center"
        >
          {/* SVG curved connectors */}
          <svg
            width={svgSize.width}
            height={svgSize.height}
            viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {SERVICE_PATHWAYS.map((pathway, index) => {
              const isHighlighted = hoveredId === pathway.id;
              return (
                <path
                  key={pathway.id}
                  ref={(el) => {
                    desktopPathRefs.current[index] = el;
                  }}
                  d={svgPaths[index]}
                  stroke={pathway.strokeColor}
                  strokeWidth={isHighlighted ? 2.4 : 1.5}
                  strokeLinecap="round"
                  opacity={
                    hoveredId === null ? 0.78 : isHighlighted ? 1 : 0.35
                  }
                  className="transition-[stroke-width,opacity] duration-300 ease-out"
                />
              );
            })}
          </svg>

          {/* Left: Central BytesEncrypt Identity with ImagesBadge */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            <ImagesBadge
              images={HUB_PREVIEW_IMAGES}
              folderSize={{ width: 84, height: 84 }}
              teaserImageSize={{ width: 48, height: 34 }}
              hoverImageSize={{ width: 108, height: 78 }}
              hoverSpread={38}
              hoverTranslateY={-58}
              hoverRotation={15}
            >
              <div
                ref={hubRef}
                className="flex h-[74px] w-[74px] lg:h-[84px] lg:w-[84px] items-center justify-center overflow-hidden rounded-[20px] lg:rounded-[22px] bg-[#0B0D12] p-1.5 shadow-[0_16px_32px_-12px_rgba(11,13,18,0.35)] ring-1 ring-slate-900/15 transition-transform duration-300 ease-out hover:scale-[1.04]"
              >
                <Image
                  src="/bytesencrypt_logo.jpg"
                  alt="Bytes Encrypt logo"
                  width={84}
                  height={84}
                  priority
                  className="h-full w-full object-contain rounded-[14px]"
                />
              </div>
            </ImagesBadge>
            <span className="mt-3 text-[18px] lg:text-[20px] font-semibold leading-none tracking-tight text-slate-950 whitespace-nowrap">
              Bytes Encrypt
            </span>
          </div>

          {/* Center spacer column for SVG curves */}
          <div aria-hidden="true" />

          {/* Right: Three Service Category Blocks */}
          <div className="relative z-10 flex flex-col gap-8 lg:gap-11">
            {SERVICE_PATHWAYS.map((pathway, index) => {
              const Icon = PATHWAY_ICONS[pathway.id] || Shield01Icon;
              const isTraining = pathway.id === "training";
              const isHighlighted = hoveredId === pathway.id;

              return (
                <a
                  key={pathway.id}
                  ref={(el) => {
                    serviceRowRefs.current[index] = el;
                  }}
                  href={pathway.href}
                  onClick={() => handleSelect(pathway)}
                  onMouseEnter={() => setHoveredId(pathway.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(pathway.id)}
                  onBlur={() => setHoveredId(null)}
                  className={`group flex w-full items-center gap-3.5 lg:gap-4 rounded-2xl p-2 -m-2 transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30 ${
                    isHighlighted ? "translate-x-1.5" : "translate-x-0"
                  }`}
                >
                  <span
                    ref={(el) => {
                      iconBoxRefs.current[index] = el;
                    }}
                    className={`flex h-11 w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ease-out ${
                      isTraining
                        ? isHighlighted
                          ? "border-emerald-500/50 bg-emerald-600 text-white"
                          : "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : isHighlighted
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-slate-200 bg-[#F7F8FC] text-slate-900"
                    }`}
                  >
                    <HugeiconsIcon icon={Icon} size={21} strokeWidth={1.65} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`text-base lg:text-[19px] font-semibold tracking-tight transition-colors duration-300 ${
                        isHighlighted
                          ? isTraining
                            ? "text-emerald-700"
                            : "text-indigo-600"
                          : "text-slate-950"
                      }`}
                    >
                      {pathway.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] lg:text-sm text-slate-500 leading-snug">
                      {pathway.summary}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Connected Timeline (< md) */}
        <div className="mt-8 md:hidden">
          <div className="flex items-center gap-3.5">
            <ImagesBadge
              images={HUB_PREVIEW_IMAGES}
              folderSize={{ width: 56, height: 56 }}
              teaserImageSize={{ width: 34, height: 24 }}
              hoverImageSize={{ width: 76, height: 55 }}
              hoverSpread={28}
              hoverTranslateY={-42}
              hoverRotation={14}
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#0B0D12] p-1 shadow-[0_12px_24px_-10px_rgba(11,13,18,0.35)] ring-1 ring-slate-900/15">
                <Image
                  src="/bytesencrypt_logo.jpg"
                  alt="Bytes Encrypt logo"
                  width={56}
                  height={56}
                  priority
                  className="h-full w-full object-contain rounded-xl"
                />
              </div>
            </ImagesBadge>
            <span className="text-[20px] font-semibold leading-none tracking-tight text-slate-950">
              Bytes Encrypt
            </span>
          </div>

          <div className="relative mt-6 pl-7 sm:pl-8">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-[13px] top-0 h-full w-4 overflow-visible"
              viewBox="0 0 16 300"
              preserveAspectRatio="none"
            >
              <path
                ref={mobileStemRef}
                d="M 8 0 L 8 300"
                stroke="#CBD5E1"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>

            <div className="space-y-3.5">
              {SERVICE_PATHWAYS.map((pathway) => {
                const Icon = PATHWAY_ICONS[pathway.id] || Shield01Icon;
                const isTraining = pathway.id === "training";

                return (
                  <a
                    key={pathway.id}
                    href={pathway.href}
                    onClick={() => handleSelect(pathway)}
                    className="relative flex w-full items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[#F7F8FC] p-3.5 sm:p-4 text-left transition-colors duration-200 hover:bg-white"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[20px] sm:-left-[24px] top-6 h-2.5 w-2.5 rounded-full border-2 border-white"
                      style={{ backgroundColor: pathway.strokeColor }}
                    />

                    <span
                      className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isTraining
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-white text-slate-900"
                      }`}
                    >
                      <HugeiconsIcon icon={Icon} size={19} strokeWidth={1.65} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] sm:text-base font-semibold tracking-tight text-slate-950">
                        {pathway.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] sm:text-sm text-slate-500 leading-snug">
                        {pathway.summary}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
