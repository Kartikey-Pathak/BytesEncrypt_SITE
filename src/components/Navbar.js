"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  ArrowDown01Icon,
  Menu01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";

const NAV_LINKS = [
  { label: "Services", href: "#services", hasCaret: true },
  { label: "Development", href: "#development", hasCaret: true },
  { label: "Training", href: "#training", hasCaret: true },
  { label: "Approach", href: "#approach", hasCaret: false },
  { label: "Contact", href: "#contact", hasCaret: false },
];

export default function Navbar({ onSelectPillar }) {
  const [open, setOpen] = useState(false);

  const handleNavClick = (href) => {
    setOpen(false);
    if (href === "#development" && onSelectPillar) {
      onSelectPillar("development");
    } else if (href === "#services" && onSelectPillar) {
      onSelectPillar("cybersecurity");
    }
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div className="h-14 sm:h-16 px-3 sm:px-4 rounded-full bg-white/60 backdrop-blur-sm  shadow-[0_10px_35px_-10px_rgba(15,23,42,0.12)] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="#"
            className="flex items-center gap-2.5 pl-1 pr-2 group focus:outline-none shrink-0"
          >
            <div className="h-8 w-8 rounded-full overflow-hidden ring-1 ring-slate-900/10 shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/bytesencrypt_logo.jpg"
                alt="BytesEncrypt Logo"
                width={32}
                height={32}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <span className="text-base font-bold tracking-tight text-slate-950">
              BytesEncrypt
            </span>
          </Link>

          {/* Spacious minimal navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-slate-700 hover:text-slate-950 transition-colors"
              >
                <span>{item.label}</span>
                {item.hasCaret && (
                  <HugeiconsIcon
                    icon={ArrowDown01Icon}
                    size={12}
                    strokeWidth={1.8}
                    className="text-slate-400"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Primary solid black pill CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-[13px] font-medium bg-[#0B0D12] text-white hover:bg-indigo-600 transition-colors duration-200"
            >
              <span>Book a discovery call</span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={15}
                strokeWidth={1.8}
              />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-full text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <HugeiconsIcon
              icon={open ? Cancel01Icon : Menu01Icon}
              size={18}
              strokeWidth={1.8}
            />
          </button>
        </div>

        {/* Clean mobile drawer */}
        {open && (
          <div className="md:hidden mt-2 rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-xl p-4 space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full text-sm font-medium bg-[#0B0D12] text-white"
            >
              <span>Book a discovery call</span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={15}
                strokeWidth={1.8}
              />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
