"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { CYBER_GROUPS, PILLARS, SERVICES } from "@/data/services";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { PointerHighlight } from "@/components/ui/pointer-highlight";
import Carousel from "@/components/ui/carousel";
import IconBadge from "./IconBadge";

const CARD_SPRING = {
  type: "spring",
  stiffness: 250,
  damping: 29,
  mass: 0.9,
};

const GROUP_CANVAS_COLORS = {
  offensive: [
    [99, 102, 241],
    [16, 185, 129],
  ],
  cloud: [
    [56, 189, 248],
    [99, 102, 241],
  ],
  consulting: [
    [129, 140, 248],
    [167, 139, 250],
  ],
  awareness: [
    [52, 211, 153],
    [56, 189, 248],
  ],
  development: [
    [99, 102, 241],
    [56, 189, 248],
  ],
  training: [
    [16, 185, 129],
    [99, 102, 241],
  ],
};

function ServiceCardItem({ service, id, isExpanded, isCurrent, onOpen }) {
  const [hovered, setHovered] = useState(false);
  const showCanvas = hovered && isCurrent && !isExpanded;
  const colors = GROUP_CANVAS_COLORS[service.group] || [
    [99, 102, 241],
    [56, 189, 248],
  ];

  return (
    <motion.button
      type="button"
      layoutId={`service-surface-${service.id}-${id}`}
      transition={CARD_SPRING}
      onMouseEnter={() => isCurrent && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={(e) => {
        if (!isCurrent) return;
        e.stopPropagation();
        setHovered(false);
        onOpen(service);
      }}
      style={{ opacity: isExpanded ? 0 : 1 }}
      className="group relative w-full h-full text-left rounded-3xl bg-[#F7F8FC] border border-slate-200/80 p-7 flex flex-col justify-between cursor-pointer focus:outline-none overflow-hidden shadow-[0_14px_34px_-22px_rgba(15,23,42,0.18)]"
    >
      <AnimatePresence>
        {showCanvas && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <CanvasRevealEffect
              animationSpeed={3.2}
              containerClassName="bg-[#0B0D12]"
              colors={colors}
              dotSize={2.5}
            />
            <div className="absolute inset-0 bg-[#0B0D12]/35 [mask-image:radial-gradient(360px_at_center,white,transparent)]" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full">
        <div className="flex items-center justify-between gap-3 mb-7">
          <IconBadge
            name={service.icon}
            size={23}
            className={`transition-colors duration-200 ${
              showCanvas ? "text-indigo-300" : "text-slate-700"
            }`}
          />
          <span
            className={`text-xs transition-colors duration-200 ${
              showCanvas ? "text-slate-300" : "text-slate-400"
            }`}
          >
            {service.groupLabel}
          </span>
        </div>

        <motion.h3
          layout="position"
          layoutId={`service-title-${service.id}-${id}`}
          transition={CARD_SPRING}
          className={`text-lg sm:text-xl font-semibold tracking-tight transition-colors duration-200 ${
            showCanvas ? "text-white" : "text-slate-950"
          }`}
        >
          {service.title}
        </motion.h3>
        <p
          className={`mt-2 text-sm leading-relaxed transition-colors duration-200 ${
            showCanvas ? "text-slate-200" : "text-slate-500"
          }`}
        >
          {service.tagline}
        </p>
      </div>

      <div
        className={`relative z-10 mt-7 flex items-center gap-1.5 text-xs font-medium transition-colors duration-200 ${
          showCanvas ? "text-white" : "text-slate-500"
        }`}
      >
        <span>{isCurrent ? "Read scope" : "Select card"}</span>
        <HugeiconsIcon
          icon={ArrowUpRight01Icon}
          size={14}
          strokeWidth={1.6}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </motion.button>
  );
}

export default function ServiceShowcase({
  activePillar,
  setActivePillar,
  onDiscussService,
}) {
  const [cyberGroup, setCyberGroup] = useState("all");
  const [active, setActive] = useState(null);
  const modalRef = useRef(null);
  const id = useId();

  const pillarInfo =
    PILLARS.find((pillar) => pillar.id === activePillar) || PILLARS[0];

  const visibleServices = SERVICES.filter((service) => {
    if (service.pillar !== activePillar) return false;
    if (activePillar === "cybersecurity" && cyberGroup !== "all") {
      return service.group === cyberGroup;
    }
    return true;
  });

  const activeGroupMeta =
    CYBER_GROUPS.find((item) => item.id === cyberGroup) || CYBER_GROUPS[0];

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setActive(null);
      }
    }

    if (active) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  useOutsideClick(modalRef, () => setActive(null));

  return (
    <section
      id="services"
      className="relative bg-white py-16 sm:py-24 scroll-mt-24"
    >
      <div id="development" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial header + clean segmented switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.03em] text-slate-950 leading-[1.15]">
              <PointerHighlight
                rectangleClassName="border-indigo-500/70 bg-indigo-500/[0.06] rounded-xl"
                pointerClassName="text-indigo-600 h-5 w-5"
              >
                <span className="px-2.5 py-0.5 inline-block">
                  {pillarInfo.title}
                </span>
              </PointerHighlight>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {pillarInfo.subtitle}
            </p>
          </div>

          <div className="relative flex flex-wrap gap-1.5 p-1.5 rounded-full bg-slate-100/90 border border-slate-200/70 w-fit">
            <GlowingEffect
              spread={40}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={2}
            />
            {PILLARS.map((pillar) => {
              const isActive = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(pillar.id)}
                  className={`relative z-10 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-slate-950 shadow-xs"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {pillar.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean sub-group tabs for Cyber Security */}
        {activePillar === "cybersecurity" && (
          <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/70">
            <div className="flex flex-wrap gap-2">
              {CYBER_GROUPS.map((group) => {
                const isSelected = cyberGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setCyberGroup(group.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#0B0D12] text-white"
                        : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70 hover:text-slate-950"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500">{activeGroupMeta.tagline}</p>
          </div>
        )}

        <LayoutGroup id={`services-group-${id}`}>
          {/* Smooth Aceternity 3D Carousel with CanvasRevealEffect cards */}
          <Carousel
            items={visibleServices}
            resetKey={`${activePillar}-${cyberGroup}`}
            renderItem={(service, isCurrent) => (
              <ServiceCardItem
                service={service}
                id={id}
                isCurrent={isCurrent}
                isExpanded={active?.id === service.id}
                onOpen={setActive}
              />
            )}
          />

          {/* Smooth backdrop */}
          <AnimatePresence>
            {active && (
              <motion.div
                key="service-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 bg-slate-950/30 backdrop-blur-[3px] z-50"
              />
            )}
          </AnimatePresence>

          {/* Expanded shared-element card */}
          <AnimatePresence>
            {active && (
              <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6 pointer-events-none">
                <motion.div
                  key={`expanded-${active.id}`}
                  layoutId={`service-surface-${active.id}-${id}`}
                  transition={CARD_SPRING}
                  ref={modalRef}
                  className="pointer-events-auto w-full sm:max-w-xl max-h-[88vh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl border border-slate-200/90 shadow-[0_32px_90px_-24px_rgba(15,23,42,0.28)] overflow-hidden"
                >
                  {/* Header */}
                  <div className="px-7 sm:px-9 pt-7 pb-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <IconBadge
                        name={active.icon}
                        size={22}
                        className="text-indigo-600"
                      />
                      <span className="text-xs font-medium text-slate-400">
                        {active.groupLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActive(null)}
                      aria-label="Close service details"
                      className="h-9 w-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <HugeiconsIcon
                        icon={Cancel01Icon}
                        size={16}
                        strokeWidth={1.6}
                      />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="px-7 sm:px-9 pb-7 overflow-y-auto space-y-6">
                    <div>
                      <motion.h3
                        layout="position"
                        layoutId={`service-title-${active.id}-${id}`}
                        transition={CARD_SPRING}
                        className="text-2xl sm:text-[26px] font-semibold tracking-tight text-slate-950"
                      >
                        {active.title}
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, transition: { duration: 0.12 } }}
                        transition={{ duration: 0.24, delay: 0.05 }}
                        className="mt-1.5 text-sm font-medium text-indigo-600"
                      >
                        {active.tagline}
                      </motion.p>
                    </div>

                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.1 } }}
                      transition={{ duration: 0.26, delay: 0.08 }}
                      className="text-sm sm:text-[15px] text-slate-600 leading-relaxed"
                    >
                      {active.story}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.1 } }}
                      transition={{ duration: 0.26, delay: 0.12 }}
                      className="pt-4 border-t border-slate-100 space-y-3"
                    >
                      <p className="text-xs font-medium text-slate-400">
                        What you walk away with
                      </p>
                      <ul className="space-y-2.5">
                        {active.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-snug"
                          >
                            <span
                              className="text-indigo-500 font-semibold select-none"
                              aria-hidden="true"
                            >
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Footer */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    transition={{ duration: 0.2, delay: 0.12 }}
                    className="px-7 sm:px-9 py-5 bg-[#FAFAFD] border-t border-slate-100 flex items-center justify-between gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => setActive(null)}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      Close
                    </button>

                    <a
                      href="#contact"
                      onClick={() => {
                        const selectedTitle = active.title;
                        setActive(null);
                        if (onDiscussService) onDiscussService(selectedTitle);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-[#0B0D12] text-white hover:bg-indigo-600 transition-colors"
                    >
                      <span>Scope {active.title}</span>
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        size={15}
                        strokeWidth={1.6}
                      />
                    </a>
                  </motion.div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </section>
  );
}
