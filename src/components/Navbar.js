"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiMail01Icon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";
import SidebarNavItem from "@/components/services/shared/SidebarNavItem";
import { PILLARS } from "@/data/services";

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
      window.__lenis?.stop();
      gsap.set(overlay, { visibility: "visible", pointerEvents: "auto" });
      gsap.to(backdrop, { opacity: 1, duration: 0.22, ease: "power2.out" });
      gsap.to(drawer, {
        xPercent: 0,
        duration: 0.28,
        ease: "power3.out",
        force3D: true,
      });
    } else {
      window.__lenis?.start();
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

  const isServicesRoute =
    pathname?.startsWith("/services") ||
    pathname?.startsWith("/software-development") ||
    pathname?.startsWith("/training");

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.start();
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleHashNavigation = (e, href) => {
    setServicesOpen(false);
    setMobileOpen(false);

    if (href.startsWith("/#")) {
      if (pathname === "/") {
        const targetId = href.slice(2);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          e.preventDefault();
          window.history.replaceState(null, "", href);
          requestAnimationFrame(() => {
            if (window.__lenis) {
              window.__lenis.start();
              window.__lenis.scrollTo(targetEl, { offset: -80 });
            } else {
              targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          });
        }
      }
      return;
    }

    scrollToTop();
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/92 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          {/* Minimal Bold Xerodays-style Brand Wordmark */}
          <Link
            href="/"
            onClick={(e) => handleHashNavigation(e, "/")}
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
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

          {/* Desktop Centered Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-[14px] font-medium text-[#081C44]">
            <Link
              href="/"
              onClick={(e) => handleHashNavigation(e, "/")}
              className={`transition-colors text-[1rem] hover:text-[#0B4FF0] ${pathname === "/" ? "text-[#0B4FF0]" : ""
                }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              onClick={(e) => handleHashNavigation(e, "/about")}
              className={`transition-colors text-[1rem] hover:text-[#0B4FF0] ${pathname === "/about" ? "text-[#0B4FF0] font-semibold" : ""
                }`}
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
                className={`inline-flex items-center gap-1 py-2 transition-colors cursor-pointer ${servicesOpen || isServicesRoute
                  ? "text-[#0B4FF0] font-semibold"
                  : "text-[#081C44] hover:text-[#0B4FF0]"
                  }`}
              >
                <span className="text-[1rem]">Our Offerings</span>
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  size={13}
                  strokeWidth={2}
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180 text-[#0B4FF0]" : "text-slate-500"
                    }`}
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  aria-label="Services"
                  className="absolute left-0 top-full pt-3 w-56"
                >
                  <div className="rounded-xl border border-slate-100 bg-white shadow-[0_18px_45px_-12px_rgba(8,28,68,0.16)] py-2 px-2 flex flex-col">
                    {[
                      { label: "Cyber Security", href: "/services/cyber-security" },
                      {
                        label: "Software Development",
                        href: "/software-development",
                      },
                      { label: "Training", href: "/training" },
                    ].map((item) => {
                      const active =
                        pathname === item.href ||
                        pathname?.startsWith(`${item.href}/`);

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={(e) => handleHashNavigation(e, item.href)}
                          className={`rounded-lg px-4 py-2.5 text-[14px] font-medium transition-colors ${
                            active
                              ? "bg-[#F4F8FF] text-[#0B4FF0] font-semibold"
                              : "text-[#081C44] hover:bg-[#F8FAFF] hover:text-[#0B4FF0]"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/blogs"
              onClick={(e) => handleHashNavigation(e, "/blogs")}
              className={`transition-colors text-[1rem] hover:text-[#0B4FF0] ${pathname === "/blogs" ? "text-[#0B4FF0] font-semibold" : ""
                }`}
            >
              Blogs
            </Link>

            <Link
              href="/#contact"
              onClick={(e) => handleHashNavigation(e, "/#contact")}
              className="transition-colors text-[1rem] hover:text-[#0B4FF0]"
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Area matching Xerodays Circular Blue Icon + Label */}
          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              onClick={(e) => handleHashNavigation(e, "/#contact")}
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
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full overflow-hidden ring-1 ring-slate-900/10 shrink-0">
                  <Image
                    src="/bytesencrypt_logo.jpg"
                    alt="Bytes Encrypt Logo"
                    width={32}
                    height={32}
                    className="h-full w-full object-cover"
                  />
                </div> 
                <span className="font-display text-lg font-extrabold text-black">
                  Bytes Encrypt
                </span>
              </div>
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
                <p className="inline-flex items-center rounded-full bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs mb-3">
                 Our Offerings
                </p>
                <div className="space-y-2.5">
                  {PILLARS.map((pillar, idx) => (
                    <SidebarNavItem
                      key={pillar.id}
                      itemId={pillar.id}
                      index={idx}
                      label={pillar.label}
                      href={pillar.href}
                      isActive={
                        pathname === pillar.href ||
                        pathname?.startsWith(`${pillar.href}/`)
                      }
                      onClick={(e) => handleHashNavigation(e, pillar.href)}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                {[
                  { label: "Home", href: "/", theme: "mint" },
                  { label: "About Us", href: "/about", theme: "lilac" },
                  { label: "Blogs", href: "/blogs", theme: "rose" },
                  { label: "Contact", href: "/#contact", theme: "teal" },
                ].map((link, idx) => (
                  <SidebarNavItem
                    key={link.label}
                    theme={link.theme}
                    index={idx}
                    label={link.label}
                    href={link.href}
                    isActive={
                      link.href !== "/#contact" &&
                      (link.href === "/"
                        ? pathname === "/"
                        : pathname === link.href ||
                          pathname?.startsWith(`${link.href}/`))
                    }
                    onClick={(e) => handleHashNavigation(e, link.href)}
                  />
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/#contact"
            onClick={(e) => handleHashNavigation(e, "/#contact")}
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
