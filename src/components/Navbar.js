"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiMail01Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  Book02Icon,
  Cancel01Icon,
  Menu01Icon,
  Shield01Icon,
  SourceCodeIcon,
} from "@hugeicons/core-free-icons";
import { PILLARS } from "@/data/services";

const DIVISION_META = {
  cybersecurity: {
    icon: Shield01Icon,
    badgeClass: "bg-[#EFF4FF] text-[#0B4FF0]",
    count: "11 Services",
  },
  development: {
    icon: SourceCodeIcon,
    badgeClass: "bg-[#EFF4FF] text-[#0B4FF0]",
    count: "6 Services",
  },
  training: {
    icon: Book02Icon,
    badgeClass: "bg-[#ECFDF5] text-[#059669]",
    count: "5 Programs",
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const hoverTimeoutRef = useRef(null);
  const dropdownWrapperRef = useRef(null);
  const overlayRef = useRef(null);
  const backdropRef = useRef(null);
  const drawerRef = useRef(null);

  const openServicesDialog = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setServicesOpen(true);
  };

  const closeServicesDialog = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => setServicesOpen(false), 140);
  };

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!overlayRef.current || !backdropRef.current || !drawerRef.current) return;
    gsap.set(overlayRef.current, { visibility: "hidden", pointerEvents: "none" });
    gsap.set(backdropRef.current, { opacity: 0 });
    gsap.set(drawerRef.current, { xPercent: 100, force3D: true });
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    const backdrop = backdropRef.current;
    const drawer = drawerRef.current;
    if (!overlay || !backdrop || !drawer) return;

    gsap.killTweensOf([backdrop, drawer]);

    if (mobileOpen) {
      gsap.set(overlay, { visibility: "visible", pointerEvents: "auto" });
      gsap.to(backdrop, { opacity: 1, duration: 0.22, ease: "power2.out" });
      gsap.to(drawer, {
        xPercent: 0,
        duration: 0.28,
        ease: "power3.out",
        force3D: true,
      });
    } else {
      gsap.to(backdrop, { opacity: 0, duration: 0.18, ease: "power2.out" });
      gsap.to(drawer, {
        xPercent: 100,
        duration: 0.22,
        ease: "power2.inOut",
        force3D: true,
        onComplete: () => {
          gsap.set(overlay, { visibility: "hidden", pointerEvents: "none" });
        },
      });
    }
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(e.target)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const isServicesRoute = pathname?.startsWith("/services");

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/92 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          {/* Minimal Bold Xerodays-style Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 shrink-0 group focus:outline-none"
          >
            <span className="font-display text-xl sm:text-[22px] font-extrabold tracking-[-0.04em] text-[#081C44] group-hover:text-[#0B4FF0] transition-colors">
              bytes<span className="text-[#0B4FF0]">encrypt</span>
            </span>
          </Link>

          {/* Desktop Centered Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-[14px] font-medium text-[#081C44]">
            <Link
              href="/"
              className={`transition-colors hover:text-[#0B4FF0] ${
                pathname === "/" ? "text-[#0B4FF0] font-semibold" : ""
              }`}
            >
              Home
            </Link>

            <Link
              href="/#about"
              className="transition-colors hover:text-[#0B4FF0]"
            >
              About Us
            </Link>

            {/* Services Hover Dialog */}
            <div
              ref={dropdownWrapperRef}
              className="relative"
              onMouseEnter={openServicesDialog}
              onMouseLeave={closeServicesDialog}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 py-2 transition-colors cursor-pointer ${
                  servicesOpen || isServicesRoute
                    ? "text-[#0B4FF0] font-semibold"
                    : "text-[#081C44] hover:text-[#0B4FF0]"
                }`}
              >
                <span>Services</span>
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  size={13}
                  strokeWidth={2}
                  className={`transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-[#0B4FF0]" : "text-slate-500"
                  }`}
                />
              </button>

              {servicesOpen && (
                <div
                  role="dialog"
                  aria-label="BytesEncrypt Services"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[650px]"
                >
                  <div className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-15px_rgba(8,28,68,0.18)] p-5">
                    <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-slate-100">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B4FF0]">
                        Choose a Service Practice
                      </span>
                      <span className="text-xs text-slate-400">
                        Opens dedicated route page
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3.5">
                      {PILLARS.map((pillar) => {
                        const meta =
                          DIVISION_META[pillar.id] || DIVISION_META.cybersecurity;
                        const active = pathname === pillar.href;

                        return (
                          <Link
                            key={pillar.id}
                            href={pillar.href}
                            onClick={() => setServicesOpen(false)}
                            className={`group/card rounded-xl border p-4 flex flex-col justify-between transition-all ${
                              active
                                ? "border-[#0B4FF0] bg-[#F4F8FF]"
                                : "border-slate-100 bg-[#FAFCFF] hover:border-[#0B4FF0]/40 hover:bg-white hover:shadow-md"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between mb-3">
                                <span
                                  className={`h-9 w-9 rounded-lg flex items-center justify-center ${meta.badgeClass}`}
                                >
                                  <HugeiconsIcon
                                    icon={meta.icon}
                                    size={18}
                                    strokeWidth={1.8}
                                  />
                                </span>
                                <span className="text-[11px] font-mono text-slate-400">
                                  {pillar.number}
                                </span>
                              </div>
                              <p className="font-display text-sm font-bold text-[#081C44] group-hover/card:text-[#0B4FF0] transition-colors">
                                {pillar.label}
                              </p>
                              <p className="mt-1.5 text-xs text-[#5D687D] leading-relaxed">
                                {pillar.shortDesc}
                              </p>
                            </div>

                            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B4FF0]">
                              <span>{meta.count}</span>
                              <HugeiconsIcon
                                icon={ArrowRight01Icon}
                                size={14}
                                strokeWidth={2}
                                className="transition-transform group-hover/card:translate-x-0.5"
                              />
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/#approach"
              className="transition-colors hover:text-[#0B4FF0]"
            >
              Approach
            </Link>

            <Link
              href="/#contact"
              className="transition-colors hover:text-[#0B4FF0]"
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Area matching Xerodays Circular Blue Icon + Label */}
          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              className="hidden sm:flex items-center gap-3 group"
            >
              <span className="h-10 w-10 rounded-full bg-[#0B4FF0] text-white flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(11,79,240,0.65)] group-hover:bg-[#083EC2] transition-colors shrink-0">
                <HugeiconsIcon icon={AiMail01Icon} size={18} strokeWidth={1.8} />
              </span>
              <span className="leading-tight text-left">
                <span className="block text-[11px] text-[#5D687D]">
                  Direct Contact
                </span>
                <span className="block text-xs font-bold text-[#081C44] group-hover:text-[#0B4FF0] transition-colors">
                  Get a Quote
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-slate-200 bg-white text-[#081C44] hover:border-[#0B4FF0] hover:text-[#0B4FF0] transition-colors cursor-pointer"
            >
              <HugeiconsIcon
                icon={mobileOpen ? Cancel01Icon : Menu01Icon}
                size={18}
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sideways Glass Drawer */}
      <div
        ref={overlayRef}
        aria-hidden={!mobileOpen}
        className="fixed inset-0 z-[60] lg:hidden invisible touch-none"
      >
        <div
          ref={backdropRef}
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-[#081C44]/35 backdrop-blur-sm"
          aria-hidden="true"
        />

        <aside
          ref={drawerRef}
          aria-label="Mobile navigation"
          className="absolute top-0 right-0 h-dvh w-[min(86vw,350px)] bg-white/95 backdrop-blur-xl border-l border-slate-200 shadow-2xl flex flex-col justify-between p-6 overflow-y-auto will-change-transform"
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-slate-100">
              <span className="font-display text-lg font-extrabold text-[#081C44]">
                bytes<span className="text-[#0B4FF0]">encrypt</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="h-9 w-9 rounded-lg border border-slate-200 flex items-center justify-center text-[#081C44] cursor-pointer"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={1.8} />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B4FF0] mb-3">
                  Services
                </p>
                <div className="space-y-2">
                  {PILLARS.map((pillar) => (
                    <Link
                      key={pillar.id}
                      href={pillar.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#F8FAFF] px-4 py-3 text-sm font-semibold text-[#081C44] hover:border-[#0B4FF0]/40 hover:text-[#0B4FF0] transition-colors"
                    >
                      <span>{pillar.label}</span>
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        size={15}
                        strokeWidth={1.8}
                      />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-col gap-1">
                {[
                  { label: "Home", href: "/" },
                  { label: "About Us", href: "/#about" },
                  { label: "Approach", href: "/#approach" },
                  { label: "Contact", href: "/#contact" },
                ].map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#081C44] hover:bg-[#F8FAFF] hover:text-[#0B4FF0] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold bg-[#0B4FF0] text-white hover:bg-[#083EC2] transition-colors shadow-lg"
          >
            <span>Get a Quote</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
          </Link>
        </aside>
      </div>
    </>
  );
}
