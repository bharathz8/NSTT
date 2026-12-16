"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SERVICE_META, SERVICE_TYPES } from "@ns-tours/shared";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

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
    setServicesOpen(false);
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
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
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
            className={`text-sm font-medium transition-colors hover:text-[#C9A66B] ${
              pathname === "/about" ? "text-[#C9A66B]" : ""
            }`}
          >
            About
          </Link>

          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-[#C9A66B] ${
                pathname.startsWith("/services") ? "text-[#C9A66B]" : ""
              }`}
            >
              <span>Services</span>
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
                  className="absolute left-0 top-full pt-3"
                >
                  <div className="w-64 rounded-lg border border-[#E2DED5] bg-white p-2 text-[#172B36] shadow-xl">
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
                            pathname === meta.href ? "bg-[#F8F7F4] font-semibold text-[#0D506E]" : ""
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
            className={`text-sm font-medium transition-colors hover:text-[#C9A66B] ${
              pathname === "/fleet" ? "text-[#C9A66B]" : ""
            }`}
          >
            Our Vehicles
          </Link>
          <Link
            href="/contact"
            className={`text-sm font-medium transition-colors hover:text-[#C9A66B] ${
              pathname === "/contact" ? "text-[#C9A66B]" : ""
            }`}
          >
            Contact
          </Link>

          <Link
            href="/get-quote"
            className="rounded-md bg-[#C9A66B] px-5 py-2.5 text-sm font-semibold text-[#082B3D] shadow-xs transition hover:bg-[#b8955a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A66B]"
          >
            Get a Quote
          </Link>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-3 lg:hidden">
          <Link
            href="/get-quote"
            className="rounded-md bg-[#C9A66B] px-3.5 py-2 text-xs font-semibold text-[#082B3D]"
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
            className="border-t border-[#E2DED5] bg-white text-[#172B36] shadow-lg lg:hidden"
          >
            <div className="container-editorial flex flex-col gap-1 py-4">
              <Link href="/" className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-[#F8F7F4]">
                Home
              </Link>
              <Link href="/about" className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-[#F8F7F4]">
                About Us
              </Link>
              <div className="px-3 py-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#52636D]">
                  Services
                </p>
                <div className="mt-1.5 flex flex-col gap-1 border-l-2 border-[#C9A66B]/40 pl-3">
                  <Link href="/services" className="py-1.5 text-sm font-medium text-[#0D506E]">
                    All Services
                  </Link>
                  {SERVICE_TYPES.map((type) => (
                    <Link
                      key={type}
                      href={SERVICE_META[type].href}
                      className="py-1.5 text-sm text-[#172B36] hover:text-[#0D506E]"
                    >
                      {SERVICE_META[type].label}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/fleet" className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-[#F8F7F4]">
                Our Vehicles
              </Link>
              <Link href="/contact" className="rounded-md px-3 py-2.5 text-base font-medium hover:bg-[#F8F7F4]">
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

