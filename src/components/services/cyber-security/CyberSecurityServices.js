"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  HappyIcon,
  SmileIcon,
} from "@hugeicons/core-free-icons";
import { CYBER_GROUPS, CYBER_SERVICES } from "@/data/services";
import { prefersReducedMotion } from "@/lib/animations";
import CategoryCard from "./CategoryCard";
import ServiceCard from "./ServiceCard";
import ServiceFilters from "./ServiceFilters";
import SidebarNavItem from "@/components/services/shared/SidebarNavItem";
import SidebarHelpCard from "@/components/services/shared/SidebarHelpCard";
import OfferingsQuoteBand from "@/components/services/shared/OfferingsQuoteBand";
import {
  CATEGORY_CARD_CONFIG,
  CYBER_CARD_THEMES,
} from "@/components/services/cyber-security/cyberCardThemes";
import SafeImage from "@/components/ui/SafeImage";

const CATEGORIES = [
  {
    id: "offensive-security",
    number: "01",
    title: "Offensive Security",
    editorialDescription:
      "We test your systems from an attacker's perspective to uncover weaknesses that automated tools may miss.",
    shortDescription:
      "Penetration testing, red teaming, vulnerability scanning, AI testing, and secure code review.",
    serviceCountLabel: "05 Services",
  },
  {
    id: "cloud-security",
    number: "02",
    title: "Cloud Security",
    editorialDescription:
      "We review cloud configurations, permissions, exposure, and monitoring to help reduce avoidable risks.",
    shortDescription:
      "Attacker-side reviews of AWS, Azure, and Google Cloud permissions, storage, and logging.",
    serviceCountLabel: "01 Service",
  },
  {
    id: "security-consulting",
    number: "03",
    title: "Security Consulting",
    editorialDescription:
      "We help organizations build practical security strategies, improve governance, and prepare for compliance requirements.",
    shortDescription:
      "ISMS / ISO 27001 readiness and Virtual CISO leadership tailored to your growth.",
    serviceCountLabel: "02 Services",
  },
  {
    id: "security-awareness",
    number: "04",
    title: "Security Awareness",
    editorialDescription:
      "We help people recognize threats through realistic demonstrations, phishing simulations, and interactive learning.",
    shortDescription:
      "Live attack demonstrations, phishing simulations, and role-based interactive training.",
    serviceCountLabel: "03 Services",
  },
];

export default function CyberSecurityServices() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openAccordion, setOpenAccordion] = useState("offensive-security");
  const [quoteName, setQuoteName] = useState("");
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quoteService, setQuoteService] = useState("Penetration Testing");
  const [quoteMessage, setQuoteMessage] = useState("");
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const filteredCardsRef = useRef(null);
  const scrollRafRef = useRef(0);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  const scrollToElement = (el, offset = -84) => {
    if (!el) return;
    cancelAnimationFrame(scrollRafRef.current);
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = requestAnimationFrame(() => {
        const reduced = prefersReducedMotion();
        if (window.__lenis && !reduced) {
          window.__lenis.resize();
          window.__lenis.scrollTo(el, { offset });
        } else {
          el.scrollIntoView({
            behavior: reduced ? "auto" : "smooth",
            block: "start",
          });
        }
      });
    });
  };

  const handleSelectCategory = (id) => {
    setSelectedCategory((prev) => (prev === id ? "all" : id));
    setOpenAccordion(id);
    scrollToElement(filteredCardsRef.current, -84);
  };

  const handleSidebarNav = (id) => {
    setSelectedCategory(id);
    setOpenAccordion(id);
    scrollToElement(document.getElementById("service-directory"), -84);
  };

  const filteredServices =
    selectedCategory === "all"
      ? CYBER_SERVICES
      : CYBER_SERVICES.filter((s) => s.categoryId === selectedCategory);

  const filterCounts = CYBER_GROUPS.reduce((acc, group) => {
    acc[group.id] =
      group.id === "all"
        ? CYBER_SERVICES.length
        : CYBER_SERVICES.filter((s) => s.categoryId === group.id).length;
    return acc;
  }, {});

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Bytes Encrypt Quote Request: ${quoteService}`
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
              {/* Stacked Category Navigation List */}
              <div className="space-y-2.5">
                {CATEGORIES.map((cat, idx) => (
                  <SidebarNavItem
                    key={cat.id}
                    itemId={cat.id}
                    index={idx}
                    label={cat.title}
                    isActive={selectedCategory === cat.id}
                    onClick={() => handleSidebarNav(cat.id)}
                  />
                ))}
              </div>

              {/* Contact Callout Card */}
              <SidebarHelpCard titleClassName="text-lg font-medium leading-snug" />

              {/* Get A Free Quote Card */}
              <div
                id="contact"
                className="scroll-mt-24 rounded-2xl bg-[#F5F8FD] border border-[#E6ECF5] p-6"
              >
                <h2 className="text-lg font-medium text-[#0B2559]">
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
                    className="w-full rounded-lg bg-white border border-[#E6ECF5] px-3.5 py-2.5 text-sm text-[#0B2559] placeholder:text-[#4A5A78]/70 focus:outline-2 focus:outline-[#1F6FE5]"
                  />
                  <input
                    type="email"
                    required
                    value={quoteEmail}
                    onChange={(e) => setQuoteEmail(e.target.value)}
                    placeholder="E-mail Address"
                    aria-label="E-mail Address"
                    className="w-full rounded-lg bg-white border border-[#E6ECF5] px-3.5 py-2.5 text-sm text-[#0B2559] placeholder:text-[#4A5A78]/70 focus:outline-2 focus:outline-[#1F6FE5]"
                  />
                  <select
                    aria-label="Service Type"
                    value={quoteService}
                    onChange={(e) => setQuoteService(e.target.value)}
                    className="w-full rounded-lg bg-white border border-[#E6ECF5] px-3.5 py-2.5 text-sm text-[#0B2559] focus:outline-2 focus:outline-[#1F6FE5]"
                  >
                    {CYBER_SERVICES.map((s) => (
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
                    className="w-full rounded-lg bg-white border border-[#E6ECF5] px-3.5 py-2.5 text-sm text-[#0B2559] placeholder:text-[#4A5A78]/70 focus:outline-2 focus:outline-[#1F6FE5]"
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
                <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#4338CA] to-[#1E1B4B] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm mb-4">
                  Cyber Security
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                  We break in so no one else can.
                </h2>
                <p className="mt-5 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                  Your systems can look secure on the surface while hidden
                  weaknesses remain underneath. Bytes Encrypt helps you discover
                  those weaknesses, understand their business impact, and
                  strengthen your security before someone else finds them.
                </p>
              </div>

              {/* Split Expertise Block + 2-Column Checkmark List + Image */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
                <div className="md:col-span-7">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                    Security that goes beyond automated scans.
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                    A security scanner can identify known weaknesses, but
                    understanding how vulnerabilities connect and affect your
                    business requires human expertise. We assess applications,
                    infrastructure, cloud environments, AI systems, and the
                    people who interact with them.
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {CATEGORIES.map((cat) => (
                      <div
                        key={cat.id}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#081C44]"
                      >
                        <span className="inline-flex h-7 w-7 rounded-full bg-[#EEF4FE] border border-[#C9E0FC] text-[#0B4FF0] items-center justify-center shrink-0">
                          <HugeiconsIcon
                            icon={SmileIcon}
                            size={16}
                            strokeWidth={1.9}
                          />
                        </span>
                        <span>{cat.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54]">
                    <SafeImage
                      src="/about-practice.jpg"
                      fallbackSrc="/approach-cyber.svg"
                      alt="Cybersecurity analyst inspecting application and network telemetry"
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              {/* Supporting Content + 2-Up Visuals */}
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
                  Understand the risk. Know what to fix.
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#5D687D] leading-relaxed">
                  Finding a vulnerability is only the beginning. Bytes Encrypt
                  explains how a weakness could affect your business, provides
                  replayable evidence for each finding, and gives your team
                  practical guidance to address it.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54]">
                    <SafeImage
                      src="/cyber-security-audit.jpg"
                      fallbackSrc="/marquee/code-review.svg"
                      alt="Security researcher reviewing source code and pull request fixes"
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover object-center select-none"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54]">
                    <SafeImage
                      src="/cyber-security-cloud.jpg"
                      fallbackSrc="/marquee/cloud-sec.svg"
                      alt="Cloud security configuration and IAM least privilege audit"
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover object-center select-none"
                    />
                  </div>
                </div>
              </div>

              {/* Colorful Category Accordion Rows */}
              <div className="space-y-3">
                {CATEGORIES.map((cat) => {
                  const isOpen = openAccordion === cat.id;
                  const catServices = CYBER_SERVICES.filter(
                    (s) => s.categoryId === cat.id
                  );
                  const themeKey = CATEGORY_CARD_CONFIG[cat.id]?.theme || "indigo";
                  const palette =
                    CYBER_CARD_THEMES[themeKey] || CYBER_CARD_THEMES.indigo;
                  return (
                    <div
                      key={cat.id}
                      id={cat.id}
                      className={`scroll-mt-24 rounded-2xl border overflow-hidden transition-all duration-300 ${palette.cardClass}`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenAccordion((prev) =>
                            prev === cat.id ? null : cat.id
                          )
                        }
                        className={`w-full flex items-center justify-between px-5 py-4 text-left text-sm sm:text-[15px] font-semibold transition-all duration-300 cursor-pointer ${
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
                            {cat.number}
                          </span>
                          <span className={isOpen ? "text-white/75" : palette.categoryClass}>
                            —
                          </span>
                          <span>{cat.title}</span>
                        </span>
                        <HugeiconsIcon
                          icon={ArrowDown01Icon}
                          size={16}
                          strokeWidth={1.9}
                          className={`transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-white" : palette.categoryClass
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 border-t border-black/5 bg-white/95">
                          <p className="mt-3 text-sm leading-relaxed text-[#435066]">
                            {cat.editorialDescription}
                          </p>
                          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {catServices.map((s) => (
                              <li key={s.id} id={s.id} className="scroll-mt-24">
                                <a
                                  href="#contact"
                                  onClick={() => setQuoteService(s.title)}
                                  className={`inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold hover:underline ${palette.categoryClass}`}
                                >
                                  <span className="inline-flex h-6 w-6 rounded-full bg-[#E6F5EC] border border-[#C9E9D5] text-[#047857] items-center justify-center shrink-0">
                                    <HugeiconsIcon
                                      icon={HappyIcon}
                                      size={14}
                                      strokeWidth={1.9}
                                    />
                                  </span>
                                  <span>{s.title}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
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
              Explore all cyber security services.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#5D687D] leading-relaxed">
              Four core disciplines covering offensive testing, cloud
              hardening, security governance, and team awareness.
            </p>
          </div>

          {/* 4-Card GSAP Interaction Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                isSelected={selectedCategory === category.id}
                onSelect={handleSelectCategory}
              />
            ))}
          </div>

          {/* All 11 Cyber Security Service Cards */}
          <div
            ref={filteredCardsRef}
            id="filtered-services"
            className="mt-12 pt-10 border-t border-[#E6ECF5] scroll-mt-24"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <p className="font-display text-lg sm:text-xl font-bold text-[#081C44]">
                Showing {filteredServices.length}{" "}
                {filteredServices.length === 1 ? "service" : "services"}
              </p>
              <ServiceFilters
                groups={CYBER_GROUPS}
                activeGroup={selectedCategory}
                onSelectGroup={(id) => {
                  setSelectedCategory(id);
                  if (id !== "all") setOpenAccordion(id);
                }}
                counts={filterCounts}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onSelect={(item) => {
                    setOpenAccordion(item.categoryId);
                    setQuoteService(item.title);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <OfferingsQuoteBand />
    </>
  );
}
