"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SERVICE_META, SERVICE_TYPES } from "@ns-tours/shared";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const servicesButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [serviceMenu, setServiceMenu] = useState<"closed" | "hover" | "open">("closed");
  const servicesOpen = serviceMenu !== "closed";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServiceMenu("closed");
  }, [pathname]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isTransparent
          ? "bg-gradient-to-b from-[#082B3D]/80 to-transparent text-white"
          : "border-b border-[#E2DED5] bg-white/95 text-[#172B36] backdrop-blur-md shadow-xs"
      }`}
    >
      <div className="container-editorial flex h-20 items-center justify-between gap-1 lg:gap-6">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A66B] rounded"
          aria-label="NS Tours and Travels Home"
        >
          <BrandLogo
            variant={isTransparent ? "light" : "dark"}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-7" aria-label="Primary Navigation">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors hover:text-[#C9A66B] ${
              pathname === "/" ? "text-[#C9A66B]" : ""
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
            className={`text-sm font-medium transition-colors hover:text-[#C9A66B] ${
              pathname === "/about" ? "text-[#C9A66B]" : ""
            }`}
          >
            About
          </Link>

          {/* Services dropdown */}
          <div
            className="relative flex items-center"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setServiceMenu("closed");
                servicesButton.current?.focus();
              }
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setServiceMenu("closed");
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse")
                setServiceMenu((state) => (state === "closed" ? "hover" : state));
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse" && !e.currentTarget.contains(document.activeElement))
                setServiceMenu("closed");
            }}
          >
            <Link
              href="/services"
              data-section-active={pathname.startsWith("/services")}
              aria-current={pathname === "/services" ? "page" : undefined}
              className={
                pathname.startsWith("/services")
                  ? "text-sm font-semibold text-[#C9A66B]"
                  : "text-sm font-medium hover:underline"
              }
            >
              Services
            </Link>
            <button
              type="button"
              aria-label="Travel services menu"
              ref={servicesButton}
              onClick={() => setServiceMenu((state) => (state === "open" ? "closed" : "open"))}
              aria-expanded={servicesOpen}
              className="grid size-7 place-items-center rounded-full hover:bg-brand-accent/20"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute -left-4 top-full pt-3"
                >
                  <div className="max-h-[calc(100dvh-6rem)] w-64 overflow-y-auto rounded-lg border border-[#E2DED5] bg-white p-2 text-[#172B36] shadow-xl">
                    <Link
                      href="/services"
                      className="block rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#0D506E] hover:bg-[#F8F7F4]"
                    >
                      All Travel Services
                    </Link>
                    <div className="my-1 border-t border-[#E2DED5]" />
                    {SERVICE_TYPES.map((type) => {
                      const meta = SERVICE_META[type];
                      return (
                        <Link
                          key={type}
                          href={meta.href}
                          className={`block rounded-md px-3 py-2 text-sm transition-colors hover:bg-[#F8F7F4] hover:text-[#0D506E] ${
                            pathname === meta.href
                              ? "bg-[#F8F7F4] font-semibold text-[#0D506E]"
                              : ""
                          }`}
                        >
                          {meta.label}
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/fleet"
            aria-current={pathname === "/fleet" ? "page" : undefined}
            className={`text-sm font-medium transition-colors hover:text-[#C9A66B] ${
              pathname === "/fleet" ? "text-[#C9A66B]" : ""
            }`}
          >
            Our Vehicles
          </Link>
          <Link
            href="/careers"
            aria-current={pathname === "/careers" ? "page" : undefined}
            className={`text-sm font-medium transition-colors hover:text-[#C9A66B] ${pathname === "/careers" ? "text-[#C9A66B]" : ""}`}
          >
            Careers
          </Link>
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`text-sm font-medium transition-colors hover:text-[#C9A66B] ${
              pathname === "/contact" ? "text-[#C9A66B]" : ""
            }`}
          >
            Contact
          </Link>

          <Link
            href="/get-quote"
            aria-current={pathname === "/get-quote" ? "page" : undefined}
            className="rounded-full bg-[#efc386] px-6 py-3 text-sm font-semibold text-[#082B3D] shadow-xs transition hover:bg-[#b8955a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A66B]"
          >
            Get a Quote
          </Link>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-3 lg:hidden">
          <Link
            href="/get-quote"
            className="rounded-full bg-[#efc386] px-3.5 py-2.5 text-xs font-semibold text-[#082B3D]"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-md p-2 focus-visible:outline-2 focus-visible:outline-[#C9A66B]"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            aria-label="Mobile Navigation"
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setMobileOpen(false);
            }}
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-[#E2DED5] bg-white pb-12 text-[#172B36] shadow-lg lg:hidden"
          >
            <div className="container-editorial flex flex-col gap-1 py-4">
              <Link
                href="/"
                className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-[#F8F7F4]"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-[#F8F7F4]"
              >
                About Us
              </Link>
              <details className="group/mobile">
                <summary className="flex list-none cursor-pointer items-center justify-between px-3 py-2.5 text-base font-medium [&::-webkit-details-marker]:hidden">
                  Services{" "}
                  <ChevronDown
                    aria-hidden
                    size={18}
                    className="motion-safe:transition-transform group-open/mobile:rotate-180"
                  />
                </summary>
                <div className="mx-3 mb-2 flex flex-col gap-1 border-l-2 border-[#C9A66B]/40 pl-3">
                  <Link href="/services" className="py-2.5 text-sm font-medium text-[#0D506E]">
                    All Services
                  </Link>
                  {SERVICE_TYPES.map((type) => (
                    <Link
                      key={type}
                      href={SERVICE_META[type].href}
                      className="py-2.5 text-sm text-[#172B36] hover:text-[#0D506E]"
                    >
                      {SERVICE_META[type].label}
                    </Link>
                  ))}
                </div>
              </details>
              <Link
                href="/fleet"
                className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-[#F8F7F4]"
              >
                Our Vehicles
              </Link>
              <Link
                href="/careers"
                className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-[#F8F7F4]"
              >
                Careers
              </Link>
              <Link
                href="/contact"
                className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-[#F8F7F4]"
              >
                Contact Us
              </Link>
              <div className="mt-3 pt-3 border-t border-[#E2DED5]">
                <Link
                  href="/get-quote"
                  className="block w-full rounded-md bg-[#C9A66B] px-4 py-3 text-center text-sm font-semibold text-[#082B3D]"
                >
                  Plan Your Journey — Get a Quote
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
