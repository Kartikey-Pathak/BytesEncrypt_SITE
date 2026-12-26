"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  HappyIcon,
  SmileIcon,
} from "@hugeicons/core-free-icons";
import ServiceCard from "@/components/services/cyber-security/ServiceCard";
import ServiceCategoryCard from "./ServiceCategoryCard";
import SidebarNavItem from "./SidebarNavItem";
import SidebarHelpCard from "./SidebarHelpCard";
import OfferingsQuoteBand from "./OfferingsQuoteBand";
import { getServiceItemTheme } from "@/components/services/cyber-security/cyberCardThemes";
import { getCardPalette } from "@/components/services/shared/PastelHoverCard";
import SafeImage from "@/components/ui/SafeImage";

export default function ServicePillarView({
  services,
  cards,
  basePath = "",
  detailLinkLabel = "View Details",
  introHeading,
  introParagraph,
  splitHeading,
  splitParagraph,
  splitImage,
  supportingHeading,
  supportingParagraph,
  supportingImages,
  directoryHeading,
  directoryDescription,
}) {
  const [selectedId, setSelectedId] = useState(services[0]?.id || "");
  const [openAccordion, setOpenAccordion] = useState(services[0]?.id || "");
  const [quoteName, setQuoteName] = useState("");
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quoteService, setQuoteService] = useState(services[0]?.title || "");
  const [quoteMessage, setQuoteMessage] = useState("");
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const handleSidebarNav = (id) => {
    setSelectedId(id);
    setOpenAccordion(id);
    const el = document.getElementById(`accordion-${id}`);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -110 });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const handleCardSelect = (id) => {
    setSelectedId(id);
    if (services.some((s) => s.id === id)) {
      setOpenAccordion(id);
    }
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Bytes Encrypt Inquiry: ${quoteService}`
    );
    const body = encodeURIComponent(
      `Name: ${quoteName}\nEmail: ${quoteEmail}\nService: ${quoteService}\n\nMessage:\n${quoteMessage}`
    );
    window.location.href = `mailto:contact@bytesencrypt.com?subject=${subject}&body=${body}`;
    setQuoteSubmitted(true);
  };

  return (
    <>
      {/* Main Two-Column Sidebar + Editorial Content */}
      <section className="bg-white py-14 sm:py-20 border-b border-[#E6ECF5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Stacked Service Navigation List */}
              <div className="space-y-2.5">
                {services.map((item, idx) => (
                  <SidebarNavItem
                    key={item.id}
                    itemId={item.id}
                    index={idx}
                    label={item.title}
                    isActive={selectedId === item.id}
                    onClick={() => handleSidebarNav(item.id)}
                  />
                ))}
              </div>

              {/* Contact Callout Card */}
              <SidebarHelpCard description="Speak directly with a Bytes Encrypt engineer." />

              {/* Get A Free Quote Card */}
              <div
                id="contact"
                className="scroll-mt-24 rounded-2xl bg-[#F5F8FD] border border-[#E6ECF5] p-6"
              >
                <h2 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                  Get A Free Quote
                </h2>
                <form onSubmit={handleQuoteSubmit} className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    placeholder="Your Name"
                    aria-label="Your Name"
                    className="w-full rounded-lg bg-white border border-[#E6ECF5] px-3.5 py-2.5 text-sm text-[#081C44] placeholder:text-[#5D687D]/70 focus:outline-2 focus:outline-[#1F6FE5]"
                  />
                  <input
                    type="email"
                    required
                    value={quoteEmail}
                    onChange={(e) => setQuoteEmail(e.target.value)}
                    placeholder="E-mail Address"
                    aria-label="E-mail Address"
                    className="w-full rounded-lg bg-white border border-[#E6ECF5] px-3.5 py-2.5 text-sm text-[#081C44] placeholder:text-[#5D687D]/70 focus:outline-2 focus:outline-[#1F6FE5]"
                  />
                  <select
                    aria-label="Service Type"
                    value={quoteService}
                    onChange={(e) => setQuoteService(e.target.value)}
                    className="w-full rounded-lg bg-white border border-[#E6ECF5] px-3.5 py-2.5 text-sm text-[#081C44] focus:outline-2 focus:outline-[#1F6FE5]"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  <textarea
                    rows={4}
                    required
                    value={quoteMessage}
                    onChange={(e) => setQuoteMessage(e.target.value)}
                    placeholder="Type Your Message"
                    aria-label="Type Your Message"
                    className="w-full rounded-lg bg-white border border-[#E6ECF5] px-3.5 py-2.5 text-sm text-[#081C44] placeholder:text-[#5D687D]/70 focus:outline-2 focus:outline-[#1F6FE5]"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#1F6FE5] hover:bg-[#1A5FCB] py-3 text-[13px] font-medium text-white transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                  {quoteSubmitted && (
                    <p className="text-xs text-[#1F6FE5] text-center pt-1">
                      Opening your email client to contact@bytesencrypt.com
                    </p>
                  )}
                </form>
              </div>
            </aside>

            {/* Right Main Editorial Column */}
            <div className="lg:col-span-8 space-y-11">
              {/* Intro Block */}
              <div>
                <span
                  className={`inline-flex items-center rounded-full bg-gradient-to-r ${
                    basePath?.includes("training")
                      ? "from-[#EA580C] to-[#9A3412]"
                      : "from-[#1261FF] to-[#0038C8]"
                  } px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm mb-4`}
                >
                  {basePath?.includes("training")
                    ? "Training Programs"
                    : "Software Development"}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                  {introHeading}
                </h2>
                <p className="mt-5 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                  {introParagraph}
                </p>
              </div>

              {/* Split Expertise Block + 2-Column Checkmark List + Image */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
                <div className="md:col-span-7">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                    {splitHeading}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                    {splitParagraph}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {cards.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#081C44]"
                      >
                        <span className="inline-flex h-7 w-7 rounded-full bg-[#EEF4FE] border border-[#C9E0FC] text-[#0B4FF0] items-center justify-center shrink-0">
                          <HugeiconsIcon
                            icon={SmileIcon}
                            size={16}
                            strokeWidth={1.9}
                          />
                        </span>
                        <span>{item.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54]">
                    <SafeImage
                      src={splitImage.src}
                      fallbackSrc="/approach-cyber.svg"
                      alt={splitImage.alt}
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              {/* Supporting Content + 2-Up Visuals */}
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                  {supportingHeading}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                  {supportingParagraph}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {supportingImages.map((img) => (
                    <div
                      key={img.src}
                      className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54]"
                    >
                      <SafeImage
                        src={img.src}
                        fallbackSrc="/approach-cyber.svg"
                        alt={img.alt}
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover object-center"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Pale-Blue Accordion Rows */}
              <div className="space-y-3">
                {services.map((item, idx) => {
                  const isOpen = openAccordion === item.id;
                  const num = String(idx + 1).padStart(2, "0");
                  const palette = getCardPalette(
                    getServiceItemTheme(item.id),
                    idx
                  );
                  return (
                    <div
                      key={item.id}
                      id={`accordion-${item.id}`}
                      className={`scroll-mt-24 rounded-2xl border overflow-hidden transition-all duration-300 ${palette.cardClass}`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenAccordion((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        className={`w-full flex items-center justify-between px-5 py-4 text-left font-display text-sm sm:text-base font-bold transition-all duration-300 cursor-pointer ${
                          isOpen
                            ? `bg-gradient-to-r ${palette.hoverGrad} text-white`
                            : "text-[#081C44] hover:bg-white/45"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`font-mono text-xs sm:text-sm font-bold ${
                              isOpen ? "text-white/90" : palette.categoryClass
                            }`}
                          >
                            {num}
                          </span>
                          <span
                            className={
                              isOpen ? "text-white/75" : palette.categoryClass
                            }
                          >
                            —
                          </span>
                          <span>{item.title}</span>
                        </span>
                        <HugeiconsIcon
                          icon={ArrowDown01Icon}
                          size={16}
                          strokeWidth={1.9}
                          className={`shrink-0 transition-transform duration-200 ${
                            isOpen
                              ? "rotate-180 text-white"
                              : palette.categoryClass
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-2 border-t border-black/5 bg-white/95">
                          <p
                            className={`mt-2 text-xs sm:text-[13px] font-semibold ${palette.categoryClass}`}
                          >
                            {item.tagline}
                          </p>
                          <p className="mt-2 text-sm text-[#435066] leading-relaxed">
                            {item.shortDescription || item.story}
                          </p>
                          {item.highlights && (
                            <ul className="mt-4 space-y-2.5">
                              {item.highlights.map((h) => (
                                <li
                                  key={h}
                                  className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#435066] leading-relaxed"
                                >
                                  <span className="inline-flex h-6 w-6 rounded-full bg-[#E6F5EC] border border-[#C9E9D5] text-[#047857] items-center justify-center shrink-0">
                                    <HugeiconsIcon
                                      icon={HappyIcon}
                                      size={14}
                                      strokeWidth={1.9}
                                    />
                                  </span>
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {basePath && (
                            <div className="mt-4 pt-3 border-t border-[#E6ECF5]">
                              <Link
                                href={`${basePath}/${item.id}`}
                                className={`inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold hover:underline ${palette.categoryClass}`}
                              >
                                <span>{detailLinkLabel}</span>
                                <HugeiconsIcon
                                  icon={ArrowRight01Icon}
                                  size={14}
                                  strokeWidth={2}
                                />
                              </Link>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section: 4-Card GSAP Reveal connected directly to Footer */}
      <section
        id="service-directory"
        className="bg-[#F5F8FD] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
              {directoryHeading}
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#5D687D] leading-relaxed">
              {directoryDescription}
            </p>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 ${
              cards.length >= 5 ? "lg:grid-cols-3" : "lg:grid-cols-4"
            }`}
          >
            {basePath
              ? cards.map((item) => (
                  <ServiceCard
                    key={item.id}
                    service={item}
                    basePath={basePath}
                    onSelect={() => handleCardSelect(item.id)}
                  />
                ))
              : cards.map((item) => (
                  <ServiceCategoryCard
                    key={item.id}
                    item={item}
                    isSelected={selectedId === item.id}
                    onSelect={handleCardSelect}
                  />
                ))}
          </div>
        </div>
      </section>

      <OfferingsQuoteBand />
    </>
  );
}
