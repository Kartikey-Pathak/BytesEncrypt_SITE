"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiMail01Icon,
  Globe02Icon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";
import { PILLARS } from "@/data/services";

export default function Footer() {
  const [subEmail, setSubEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!subEmail.trim()) return;
    setSubscribed(true);
    setSubEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-[#061538] text-slate-300 border-t border-white/10">
      {/* Subtle Concentric Curve Accent Top-Right matching Page 3 Footer */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="pointer-events-none absolute -top-12 right-0 w-56 h-56 text-white/[0.04]"
        fill="none"
      >
        <circle cx="180" cy="40" r="60" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="180" cy="40" r="95" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="180" cy="40" r="130" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: About Us */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-base font-bold text-white">
              About Us
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
              BytesEncrypt unites offensive security testing, threat-modeled
              software development, and hands-on live-lab training to help
              teams ship and defend resilient systems.
            </p>
            <div className="space-y-2.5 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <HugeiconsIcon
                  icon={AiMail01Icon}
                  size={15}
                  strokeWidth={1.8}
                  className="text-blue-400 shrink-0"
                />
                <a
                  href="mailto:contact@bytesencrypt.com"
                  className="hover:text-white transition-colors"
                >
                  contact@bytesencrypt.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <HugeiconsIcon
                  icon={Globe02Icon}
                  size={15}
                  strokeWidth={1.8}
                  className="text-blue-400 shrink-0"
                />
                <span>Remote &amp; On-Site Delivery</span>
              </div>
              <div className="flex items-center gap-2.5">
                <HugeiconsIcon
                  icon={Shield01Icon}
                  size={15}
                  strokeWidth={1.8}
                  className="text-blue-400 shrink-0"
                />
                <span>Security Testing · Builds · Training</span>
              </div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-base font-bold text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-300">
              {PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    href={pillar.href}
                    className="hover:text-white transition-colors"
                  >
                    {pillar.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services/cyber-security#penetration-testing"
                  className="hover:text-white transition-colors"
                >
                  Penetration Testing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cyber-security#cloud-security"
                  className="hover:text-white transition-colors"
                >
                  Cloud Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Menu */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-base font-bold text-white">
              Menu
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-300">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/#about" },
                { label: "Approach", href: "/#approach" },
                { label: "Contact Us", href: "/#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter / Updates matching Page 3 Pill Input */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-base font-bold text-white">
              Our Updates
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
              Stay in the Loop: Receive BytesEncrypt advisories &amp; lab
              workshop dates.
            </p>

            {subscribed ? (
              <p className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-4 py-2.5 text-xs text-emerald-200">
                Thank you — you&apos;re subscribed for BytesEncrypt updates.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center rounded-full bg-white p-1 pl-4"
              >
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="Enter Your Email"
                  aria-label="Newsletter email address"
                  className="flex-1 min-w-0 bg-transparent text-xs text-[#081C44] placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#0B4FF0] hover:bg-[#083EC2] px-5 py-2 text-xs font-bold text-white transition-colors shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <Link
              href="/"
              className="font-display text-lg font-extrabold tracking-[-0.04em] text-white"
            >
              bytes<span className="text-blue-400">encrypt</span>
            </Link>
            <p className="mt-1 text-[11px] text-slate-400">
              © BytesEncrypt. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            {PILLARS.map((pillar) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="px-3 py-1.5 rounded-full bg-white/10 text-slate-200 hover:bg-white hover:text-[#081C44] transition-colors font-medium"
              >
                {pillar.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
