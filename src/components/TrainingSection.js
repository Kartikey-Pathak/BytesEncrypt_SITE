"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  SmileIcon,
} from "@hugeicons/core-free-icons";
import { SERVICES } from "@/data/services";
import IconBadge from "./IconBadge";

export default function TrainingSection({ onDiscussService }) {
  const programs = SERVICES.filter((s) => s.pillar === "training");
  const [activeProgramId, setActiveProgramId] = useState(programs[0].id);

  const activeProgram =
    programs.find((item) => item.id === activeProgramId) || programs[0];

  return (
    <section id="training" className="bg-white py-16 sm:py-24 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-indigo-600 mb-3">
              Live-Lab Training
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-950 leading-tight">
              Nobody learns security by watching slides.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Every Bytes Encrypt program is built around live labs where
              participants attack, defend, and investigate real systems, guided
              by people who do this work for clients.
            </p>
          </div>

          <a
            href="#contact"
            onClick={() => {
              if (onDiscussService) onDiscussService(activeProgram.title);
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-medium bg-[#0B0D12] text-white hover:bg-indigo-600 transition-colors w-fit shrink-0"
          >
            <span>Book a workshop or cohort</span>
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              size={15}
              strokeWidth={1.8}
            />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Clean selector list */}
          <div className="lg:col-span-5 space-y-2">
            {programs.map((program) => {
              const isSelected = program.id === activeProgram.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => setActiveProgramId(program.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center gap-3.5 ${
                    isSelected
                      ? "bg-white border-indigo-500/50 shadow-md shadow-indigo-500/[0.06]"
                      : "bg-[#FAFAFD] border-slate-200/70 hover:bg-white hover:border-slate-300"
                  }`}
                >
                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-indigo-50 text-indigo-600"
                        : "bg-white border border-slate-200 text-slate-600"
                    }`}
                  >
                    <IconBadge name={program.icon} size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-950 truncate">
                      {program.title}
                    </p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {program.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Clean curriculum detail card */}
          <div className="lg:col-span-7 rounded-3xl bg-[#FAFAFD] border border-slate-200/80 p-7 sm:p-9 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-indigo-600 mb-2">
                Program Syllabus
              </p>
              <h3 className="text-2xl font-semibold text-slate-950 tracking-tight">
                {activeProgram.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-indigo-600">
                {activeProgram.tagline}
              </p>
              <p className="mt-3.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {activeProgram.story}
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400">
                Included in this program
              </p>
              <ul className="space-y-2.5">
                {activeProgram.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                  >
                    <span className="inline-flex h-6 w-6 rounded-full bg-[#EEF4FE] border border-[#C9E0FC] text-[#0B4FF0] items-center justify-center shrink-0">
                      <HugeiconsIcon
                        icon={SmileIcon}
                        size={14}
                        strokeWidth={1.9}
                      />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#contact"
              onClick={() => {
                if (onDiscussService) onDiscussService(activeProgram.title);
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              <span>Request schedule for {activeProgram.title}</span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={15}
                strokeWidth={1.8}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
