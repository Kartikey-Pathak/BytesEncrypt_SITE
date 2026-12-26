"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiMail01Icon,
  ArrowRight01Icon,
  CircleCheckIcon,
} from "@hugeicons/core-free-icons";
import { PILLARS, SERVICES } from "@/data/services";
import SafeImage from "@/components/ui/SafeImage";

export default function ContactSection({
  preselectedService,
  overlapTop = false,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(
    preselectedService || "Penetration Testing"
  );
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [submitChannel, setSubmitChannel] = useState("mail");

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmitted(false);
    }

    const syncFromLocation = () => {
      const hashQueryIndex = window.location.hash.indexOf("?");
      const hashSearch =
        hashQueryIndex !== -1 ? window.location.hash.slice(hashQueryIndex + 1) : "";
      const params = new URLSearchParams(window.location.search || hashSearch);

      const paramService = params.get("service");
      if (paramService && SERVICES.some((item) => item.title === paramService)) {
        setService(paramService);
      }

      const paramEmail = params.get("email");
      if (paramEmail) {
        setEmail(paramEmail);
        setSubmitted(false);
      }
    };

    const handlePrefillEmail = (e) => {
      if (typeof e.detail === "string" && e.detail.trim()) {
        setEmail(e.detail.trim());
        setSubmitted(false);
      }
    };

    syncFromLocation();
    window.addEventListener("bytesencrypt:prefill-email", handlePrefillEmail);
    window.addEventListener("popstate", syncFromLocation);
    window.addEventListener("hashchange", syncFromLocation);

    return () => {
      window.removeEventListener("bytesencrypt:prefill-email", handlePrefillEmail);
      window.removeEventListener("popstate", syncFromLocation);
      window.removeEventListener("hashchange", syncFromLocation);
    };
  }, [preselectedService]);

  const mailtoSubject = encodeURIComponent(
    `Bytes Encrypt Quote Inquiry — ${service}`
  );
  const inquirySummary = `Name: ${name}\nEmail: ${email}\nCompany / Institution: ${company || "N/A"}\nService: ${service}\n\nScope / Notes:\n${message}`;
  const mailtoBody = encodeURIComponent(inquirySummary);
  const mailtoUrl = `mailto:contact@bytesencrypt.com?subject=${mailtoSubject}&body=${mailtoBody}`;
  const whatsappUrl = `https://wa.me/919113962011?text=${encodeURIComponent(
    `Bytes Encrypt Quote Inquiry — ${service}\n\n${inquirySummary}`
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitChannel("mail");
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const handleChannelClick = (channel, e) => {
    const form = e.currentTarget.form;
    if (form && !form.reportValidity()) return;
    setSubmitChannel(channel);
    setSubmitted(true);
    if (channel === "whatsapp") {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <div className={`relative z-20 ${overlapTop ? "bg-transparent" : "bg-white"}`}>
      {/* Floating Cobalt Blue Banner matching Page 3 Top */}
      <div
        className={`relative z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mb-14 ${
          overlapTop ? "-mt-14" : ""
        }`}
      >
        <div className="rounded-4xl bg-gradient-to-r from-[#1160FF] via-[#0B4FF0] to-[#003CC9] text-white px-6 sm:px-10 py-8 shadow-[0_24px_60px_-15px_rgba(11,79,240,0.5)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="h-12 w-12 rounded-full border border-white/40 flex items-center justify-center shrink-0">
              <HugeiconsIcon
                icon={AiMail01Icon}
                size={21}
                strokeWidth={1.8}
              />
            </span>
            <div>
              <p className="text-xs text-blue-100">Direct Security Desk</p>
              <a
                href="mailto:contact@bytesencrypt.com"
                className="font-display text-lg sm:text-xl font-bold text-white hover:underline"
              >
                contact@bytesencrypt.com
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden lg:block h-12 w-px bg-white/25"
          />

          <p className="font-display text-lg sm:text-xl font-bold leading-snug max-w-sm">
            Securing internet companies with hacker-focused engineering.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center justify-center px-7 py-3 rounded-full border border-white/60 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-[#0B4FF0] transition-colors shrink-0 w-fit"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Dark Frosted Contact Section with Practitioner Network Background */}
      <section
        id="contact"
        className="relative z-10 overflow-hidden bg-[#12151B] text-white pt-28 sm:pt-32 pb-20 scroll-mt-20"
      >
        <SafeImage
          src="/services/training-network-lab.jpg"
          alt=""
          sizes="100vw"
          className="object-cover object-center opacity-45 select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0D0F14]/75 via-[#12151B]/70 to-[#14171F]/85"
        />

        {/* Subtle Architectural Wireframe Pattern Top-Right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="pointer-events-none absolute top-0 right-0 w-64 h-64 text-white/[0.04]"
          fill="none"
        >
          <path
            d="M40 40 L120 0 L200 40 L200 120 L120 160 L40 120 Z M120 0 V160 M40 40 L120 80 L200 40"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M120 120 L200 80 L240 100 V180 L160 220 L120 200 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-5 pt-4">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-white leading-tight">
                Your industry is unique.
                <br />
                So is our approach.
              </h2>

              {/* Geometric X Grid Matrix Accent matching Page 3 */}
              <div
                aria-hidden="true"
                className="grid grid-cols-6 gap-2.5 w-36 my-6 text-xs font-mono text-white/25 select-none"
              >
                {Array.from({ length: 18 }).map((_, idx) => (
                  <span key={idx}>×</span>
                ))}
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-sm">
                Let&apos;s discuss your cybersecurity, software engineering, or
                live-lab training requirements.
              </p>
            </div>

            {/* Right Clean White Rectangular Form Fields matching Page 3 */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-lg bg-white/10 border border-white/15 p-8 text-center space-y-4">
                  <div className="mx-auto h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                    <HugeiconsIcon
                      icon={CircleCheckIcon}
                      size={25}
                      strokeWidth={1.75}
                      className="text-white bg-gray-600 rounded-full shrink-0"
                    />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Quote Brief Ready
                  </h3>
                  <p className="text-sm text-slate-200 max-w-md mx-auto">
                    Your inquiry for{" "}
                    <span className="font-semibold text-white">{service}</span>{" "}
                    is ready via{" "}
                    <span className="font-semibold text-white">
                      {submitChannel === "whatsapp"
                        ? "WhatsApp (+91 91139 62011)"
                        : "Email (contact@bytesencrypt.com)"}
                    </span>
                    . Open a draft below or modify your details.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#0B4FF0] hover:bg-[#083EC2] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                    >
                      <HugeiconsIcon
                        icon={AiMail01Icon}
                        size={15}
                        strokeWidth={2}
                      />
                      <span>Send Mail</span>
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#128C7E] hover:bg-[#0F766E] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                    >
                      <span>Send WhatsApp</span>
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        size={15}
                        strokeWidth={2}
                      />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/30 text-white text-xs font-bold uppercase tracking-[0.14em] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <span>Edit Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        className="w-full rounded-md bg-white px-4 py-3 text-sm text-[#081C44] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B4FF0]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Email <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your Email"
                        className="w-full rounded-md bg-white px-4 py-3 text-sm text-[#081C44] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B4FF0]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Company / Institution
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your Organization"
                        className="w-full rounded-md bg-white px-4 py-3 text-sm text-[#081C44] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B4FF0]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Service Interest
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-md bg-white px-4 py-3 text-sm text-[#081C44] focus:outline-none focus:ring-2 focus:ring-[#0B4FF0]"
                      >
                        {PILLARS.map((pillar) => (
                          <optgroup key={pillar.id} label={pillar.label}>
                            {SERVICES.filter((s) => s.pillar === pillar.id).map(
                              (item) => (
                                <option key={item.id} value={item.title}>
                                  {item.title}
                                </option>
                              )
                            )}
                          </optgroup>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Content <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here"
                      className="w-full rounded-md bg-white px-4 py-3 text-sm text-[#081C44] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B4FF0] resize-none"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      required
                      className="h-4 w-4 rounded border-slate-300 accent-[#0B4FF0]"
                    />
                    <span>I agree to share this inquiry with Bytes Encrypt</span>
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    <button
                      type="button"
                      onClick={(e) => handleChannelClick("mail", e)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#1160FF] to-[#0B4FF0] hover:from-[#0B4FF0] hover:to-[#083EC2] py-3.5 px-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all shadow-lg cursor-pointer"
                    >
                      <HugeiconsIcon
                        icon={AiMail01Icon}
                        size={16}
                        strokeWidth={2}
                      />
                      <span>Send Mail</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleChannelClick("whatsapp", e)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#128C7E] hover:bg-[#0F766E] py-3.5 px-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all shadow-lg cursor-pointer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.34 11.92-11.91 0-3.18-1.24-6.17-3.46-8.43Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.9-9.89 9.9Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"
                          fill="currentColor"
                        />
                      </svg>
                      <span>Send WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
