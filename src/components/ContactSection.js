"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  BadgeCheckIcon,
  Call02Icon,
  Copy01Icon,
  AiMail01Icon,
} from "@hugeicons/core-free-icons";
import { SERVICES } from "@/data/services";

export default function ContactSection({ preselectedService }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(
    preselectedService || "Penetration Testing"
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@bytesencrypt.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0D1638] scroll-mt-20"
    >
      {/* Bespoke 3D architectural glass ribbon background */}
      <Image
        src="/contact-glass-bg.jpg"
        alt=""
        fill
        className="object-cover object-center select-none pointer-events-none"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A1130]/20 via-[#0A1130]/35 to-[#0B0D12]/80"
        aria-hidden="true"
      />

      {/* Top white curved notch edge stepping onto the glass backdrop (matches reference screenshot) */}
      <div className="relative z-10 w-full leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-14 md:h-16"
          aria-hidden="true"
        >
          <path
            d="M0,0 L1440,0 L1440,56 L300,56 C250,56 232,44 212,24 C192,4 172,0 120,0 L0,0 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Two balanced cards over the 3D glass backdrop */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left frosted glass overlay card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0B1026]/45 backdrop-blur-2xl border border-white/15 p-8 sm:p-10 text-white flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-indigo-200/80 mb-4">
                Get Started
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-white">
                Let&apos;s talk about your security
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-slate-200/85 leading-relaxed">
                Book a discovery call or send us a message. We&apos;ll get back
                to you within one business day.
              </p>
            </div>

            <div className="mt-12 pt-6 border-t border-white/15 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-9 w-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-indigo-200">
                    <HugeiconsIcon
                      icon={AiMail01Icon}
                      size={17}
                      strokeWidth={1.6}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-300/75">
                      Direct Email
                    </p>
                    <p className="text-sm font-medium text-white truncate">
                      hello@bytesencrypt.com
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer shrink-0"
                >
                  <HugeiconsIcon
                    icon={copied ? BadgeCheckIcon : Copy01Icon}
                    size={13}
                    strokeWidth={1.8}
                  />
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <p className="text-xs text-slate-300/75">
                Clear scope · NDA ready · Offensive testing, secure builds &amp;
                live labs
              </p>
            </div>
          </div>

          {/* Right clean white floating form card */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FDFDFD] p-8 sm:p-10 shadow-[0_28px_70px_rgba(8,12,32,0.34)]">
            <div className="text-center max-w-md mx-auto mb-8">
              <div className="inline-flex items-center justify-center h-11 w-11 rounded-2xl bg-slate-100 text-slate-800 mb-4">
                <HugeiconsIcon
                  icon={Call02Icon}
                  size={20}
                  strokeWidth={1.6}
                />
              </div>
              <h3 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-slate-950">
                Schedule a discovery call
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
                Tell us about your goals, and we&apos;ll tailor our expertise to
                fit your needs.
              </p>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <HugeiconsIcon
                    icon={BadgeCheckIcon}
                    size={22}
                    strokeWidth={1.8}
                  />
                </div>
                <h4 className="text-xl font-semibold text-slate-950">
                  Inquiry prepared for {service}
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you{name ? `, ${name}` : ""}. Click below to send this
                  scope directly via email to{" "}
                  <span className="font-medium text-slate-900">
                    hello@bytesencrypt.com
                  </span>
                  .
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={`mailto:hello@bytesencrypt.com?subject=${encodeURIComponent(
                      `BytesEncrypt Discovery: ${service}`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nCompany: ${company}\nService: ${service}\n\n${message}`
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-[#0B0D12] text-white hover:bg-indigo-600 transition-colors"
                  >
                    <span>Open Email Draft</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={14}
                      strokeWidth={1.8}
                    />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2.5 rounded-full text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
                  >
                    Edit form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="be-name"
                    className="block text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="be-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="be-email"
                      className="block text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-1.5"
                    >
                      Business Email
                    </label>
                    <input
                      id="be-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="be-company"
                      className="block text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-1.5"
                    >
                      Company Name
                    </label>
                    <input
                      id="be-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Systems"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="be-service"
                    className="block text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-1.5"
                  >
                    Service or Training Program
                  </label>
                  <select
                    id="be-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-500 transition-colors"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="be-message"
                    className="block text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 mb-1.5"
                  >
                    Project or Scope Notes
                  </label>
                  <textarea
                    id="be-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your timeline, target applications, or team training goals..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium bg-[#0B0D12] text-white hover:bg-indigo-600 transition-colors cursor-pointer"
                  >
                    <span>Request discovery call</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={16}
                      strokeWidth={1.8}
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
