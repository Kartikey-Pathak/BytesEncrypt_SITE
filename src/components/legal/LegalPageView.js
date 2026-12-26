"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import Footer from "@/components/Footer";

export default function LegalPageView({
  eyebrow,
  title,
  subtitle,
  lastUpdated,
  alternateLink,
  sections = [],
}) {
  const router = useRouter();

  const handleClose = () => {
    try {
      const saved = sessionStorage.getItem("bytesencrypt:legal-return");
      if (saved) {
        sessionStorage.setItem("bytesencrypt:restore-scroll", "1");
      }
      const hasSameOriginHistory =
        typeof window !== "undefined" &&
        window.history.length > 1 &&
        (saved ||
          (document.referrer &&
            new URL(document.referrer).origin === window.location.origin));

      if (hasSameOriginHistory) {
        router.back();
        return;
      }
    } catch {
      // Fallback to homepage if sessionStorage or URL parsing fails
    }

    router.push("/");
  };

  const handleSectionJump = (e, id) => {
    e.preventDefault();
    const targetEl = document.getElementById(id);
    if (targetEl) {
      if (window.__lenis) {
        window.__lenis.start();
        window.__lenis.scrollTo(targetEl, { offset: -96 });
      } else {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#081C44]">
      {/* Sticky Top Legal Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E6ECF5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none"
          >
            <div className="h-8 w-8 rounded-full overflow-hidden ring-1 ring-slate-900/10 shrink-0">
              <Image
                src="/bytesencrypt_logo.jpg"
                alt="Bytes Encrypt Logo"
                width={32}
                height={32}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <span className="font-display text-xl sm:text-[22px] font-extrabold tracking-[-0.04em] text-black">
              Bytes Encrypt
            </span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            {alternateLink && (
              <Link
                href={alternateLink.href}
                className="hidden sm:inline-flex items-center text-xs font-semibold text-[#1F6FE5] hover:text-[#083EC2] transition-colors"
              >
                {alternateLink.label}
              </Link>
            )}

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close and return to previous page"
              title="Close (return to previous page)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6ECF5] bg-[#F5F8FD] text-[#081C44] hover:border-[#0B4FF0] hover:bg-[#0B4FF0] hover:text-white transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4FF0]"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Document Header Band */}
        <section className="bg-[#F5F8FD] border-b border-[#E6ECF5] py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_10px_24px_-8px_rgba(11,79,240,0.45)]">
              {eyebrow}
            </span>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
              {title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#5D687D]">
              <span className="inline-flex items-center rounded-full border border-[#E6ECF5] bg-white px-3.5 py-1.5 font-medium text-[#081C44]">
                Effective Date: {lastUpdated}
              </span>
              <span className="inline-flex items-center rounded-full border border-[#E6ECF5] bg-white px-3.5 py-1.5 font-medium text-[#081C44]">
                contact@bytesencrypt.com
              </span>
            </div>
          </div>
        </section>

        {/* Centered Legal Document Body */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Quick Table of Contents */}
            <nav
              aria-label="Document sections"
              className="rounded-2xl border border-[#E6ECF5] bg-[#F5F8FD] p-6 sm:p-7 mb-12"
            >
              <p className="font-display text-sm font-bold text-[#081C44] mb-4">
                Contents
              </p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {sections.map((sec, idx) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={(e) => handleSectionJump(e, sec.id)}
                      className="inline-flex items-baseline gap-2 text-xs sm:text-[13px] text-[#5D687D] hover:text-[#0B4FF0] transition-colors"
                    >
                      <span className="font-mono font-semibold text-[#1F6FE5]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{sec.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Numbered Sections */}
            <div className="space-y-10 divide-y divide-[#E6ECF5]">
              {sections.map((sec, idx) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="pt-10 first:pt-0 scroll-mt-24"
                >
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#1F6FE5]">
                    Section {String(idx + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-[-0.015em] text-[#081C44] leading-snug">
                    {sec.title}
                  </h2>

                  <div className="mt-4 space-y-4 text-sm sm:text-[15px] text-[#5D687D] leading-[1.8]">
                    {sec.paragraphs?.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}

                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="space-y-2.5 pl-5 list-disc marker:text-[#1F6FE5]">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    )}

                    {sec.note && (
                      <div className="rounded-xl border border-[#E6ECF5] border-l-4 border-l-[#0B4FF0] bg-[#F5F8FD] px-4 py-3.5 text-xs sm:text-[13px] text-[#081C44] leading-relaxed">
                        {sec.note}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
