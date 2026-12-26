"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  COMPUTING_MILESTONES,
  CYBER_ATTACK_MILESTONES,
} from "@/data/digitalEvolutionData";

function TimelineTrack({ title, items, accent, embedded = false }) {
  const shouldReduceMotion = useReducedMotion();
  const isComputing = accent === "blue";

  return (
    <div
      className={
        embedded
          ? "space-y-2.5"
          : "rounded-2xl border border-[#E6ECF5] bg-[#F8FBFF] p-5 sm:p-7"
      }
    >
      <div className={`flex items-center gap-2 ${embedded ? "mb-2" : "mb-6"}`}>
        <span
          className={`h-2 w-2 rounded-full ${
            isComputing ? "bg-[#0B4FF0]" : "bg-[#E11D48]"
          }`}
        />
        <h3
          className={`font-display font-bold text-[#081C44] ${
            embedded ? "text-xs sm:text-sm uppercase tracking-[0.08em]" : "text-base sm:text-lg"
          }`}
        >
          {title}
        </h3>
      </div>

      {/* Compact 4-column grid blended into Why Choose Us left column */}
      {embedded ? (
        <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {items.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : idx * 0.035,
              }}
              className={`group flex flex-col justify-between rounded-xl border p-2 shadow-[0_6px_18px_-10px_rgba(8,28,68,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_14px_28px_-12px_rgba(8,28,68,0.18)] ${
                isComputing
                  ? "border-[#DCE8FA] bg-[#F8FBFF]/90 hover:border-[#93C5FD]"
                  : "border-[#F9D8DF] bg-[#FFF8F9]/90 hover:border-[#FDA4AF]"
              }`}
            >
              <div className="text-center pb-1.5">
                <span
                  className={`inline-block rounded-full px-2 py-0.5 font-mono text-[10px] font-bold text-white shadow-xs ${
                    isComputing ? "bg-[#0B4FF0]" : "bg-[#E11D48]"
                  }`}
                >
                  {item.year}
                </span>
                <h4 className="mt-1 font-display text-[11px] font-bold text-[#081C44] leading-tight min-h-[1.6rem] flex items-center justify-center">
                  {item.title}
                </h4>
              </div>

              <div className="overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/about-practice.jpg";
                  }}
                  className="w-full h-auto aspect-[16/10] object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </motion.li>
          ))}
        </ol>
      ) : (
        <>
          {/* Full-Width Desktop Horizontal Card Timeline */}
          <div className="hidden lg:block relative">
            <ol className="grid grid-cols-8 gap-3 relative z-10">
              {items.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: shouldReduceMotion ? 0 : idx * 0.05,
                    ease: "easeOut",
                  }}
                  className="flex flex-col items-center"
                >
                  <article
                    className={`w-full flex-1 flex flex-col justify-between rounded-xl border bg-white p-2.5 shadow-sm transition-shadow hover:shadow-md ${
                      isComputing ? "border-[#D7E6FD]" : "border-[#FAD3DC]"
                    }`}
                  >
                    <div className="text-center pb-2">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-white ${
                          isComputing ? "bg-[#0B4FF0]" : "bg-[#E11D48]"
                        }`}
                      >
                        {item.year}
                      </span>
                      <h4 className="mt-1.5 font-display text-xs font-bold text-[#081C44] leading-snug min-h-[2rem] flex items-center justify-center">
                        {item.title}
                      </h4>
                    </div>

                    <div className="overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/about-practice.jpg";
                        }}
                        className="w-full h-auto aspect-[4/3] object-cover object-center"
                      />
                    </div>
                  </article>

                  <div
                    aria-hidden="true"
                    className={`h-4 w-[2px] ${
                      isComputing ? "bg-[#BFDBFE]" : "bg-[#FECDD3]"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`h-3 w-3 rounded-full border-2 bg-white ${
                      isComputing ? "border-[#0B4FF0]" : "border-[#E11D48]"
                    }`}
                  />
                </motion.li>
              ))}
            </ol>

            <div
              aria-hidden="true"
              className="relative -mt-[7px] mx-10 h-[2px] bg-[#E2E8F0] z-0"
            >
              <motion.div
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left center" }}
                className={`h-full w-full ${
                  isComputing
                    ? "bg-gradient-to-r from-[#0B4FF0] to-[#06B6D4]"
                    : "bg-gradient-to-r from-[#F97316] to-[#E11D48]"
                }`}
              />
            </div>
          </div>

          {/* Tablet & Mobile Responsive Card Grid */}
          <ol className="lg:hidden grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {items.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : idx * 0.04,
                }}
                className={`flex flex-col justify-between rounded-xl border bg-white p-2.5 shadow-sm ${
                  isComputing ? "border-[#D7E6FD]" : "border-[#FAD3DC]"
                }`}
              >
                <div className="text-center pb-2">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-white ${
                      isComputing ? "bg-[#0B4FF0]" : "bg-[#E11D48]"
                    }`}
                  >
                    {item.year}
                  </span>
                  <h4 className="mt-1.5 font-display text-xs font-bold text-[#081C44] leading-snug">
                    {item.title}
                  </h4>
                </div>

                <div className="overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/about-practice.jpg";
                    }}
                    className="w-full h-auto aspect-[4/3] object-cover object-center"
                  />
                </div>
              </motion.li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}

export default function DigitalEvolutionSection({ embedded = false }) {
  const shouldReduceMotion = useReducedMotion();

  if (embedded) {
    return (
      <div className="space-y-5">
        <TimelineTrack
          title="Evolution of Computers"
          items={COMPUTING_MILESTONES}
          accent="blue"
          embedded
        />
        <TimelineTrack
          title="Evolution of Cyber Attacks"
          items={CYBER_ATTACK_MILESTONES}
          accent="rose"
          embedded
        />
      </div>
    );
  }

  return (
    <section
      id="approach"
      aria-labelledby="digital-evolution-heading"
      className="bg-white py-16 sm:py-24 border-t border-slate-100 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          id="digital-evolution-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.03em] text-[#081C44] text-center leading-[1.12]"
        >
          Technology evolved. So did the threats.
        </motion.h2>

        <div className="mt-10 sm:mt-12 space-y-6">
          <TimelineTrack
            title="Evolution of Computers"
            items={COMPUTING_MILESTONES}
            accent="blue"
          />
          <TimelineTrack
            title="Evolution of Cyber Attacks"
            items={CYBER_ATTACK_MILESTONES}
            accent="rose"
          />
        </div>
      </div>
    </section>
  );
}
