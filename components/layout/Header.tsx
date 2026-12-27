"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { featuredProducts } from "@/data/products";

import {
  ChevronDown,
  FileText,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";

import Logo from "@/components/shared/Logo";
import { siteConfig } from "@/data/site";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "PRODUCTS", href: "/products", dropdown: true },
  { label: "SPARES & COMPONENTS", href: "/spares-components" },
  { label: "MAINTENANCE", href: "/maintenance" },
  { label: "PROJECTS", href: "/projects" },
  { label: "CONTACT US", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    document.body.classList.toggle("mobile-menu-open", mobileMenuOpen);

    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("mobile-menu-open");
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setMobileMenuOpen(false);
      setMobileProductsOpen(false);
      setProductsDropdownOpen(false);
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-all duration-500 ${
        scrolled
          ? "shadow-[0_10px_30px_rgba(15,23,42,0.12)]"
          : ""
      }`}
    >
      {/* TOP BAR */}
        <div
          className={`overflow-hidden bg-gradient-to-r from-[#07162F] via-[#0B1F44] to-[#07162F] text-white transition-[max-height,opacity,transform] duration-500 ease-in-out ${
            scrolled
              ? "max-h-0 -translate-y-1 opacity-0"
              : "max-h-12 translate-y-0 opacity-100"
          }`}
        >
        <div className="container-custom flex h-11 items-center justify-between gap-4 sm:h-12">
          {/* Contact */}
          <div className="flex min-w-0 items-center gap-4 sm:gap-6">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold tracking-wide text-white/95 transition hover:text-[#E6B93F] sm:text-sm"
            >
              <Phone size={15} className="text-[#D4A017]" />
              <span>{siteConfig.phone}</span>
            </a>

            <div className="hidden h-5 w-px bg-white/25 sm:block" />

            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden items-center gap-2 text-xs font-medium tracking-wide text-white/75 transition hover:text-white lg:flex"
            >
              <Mail size={15} className="text-[#D4A017]" />
              <span>{siteConfig.email}</span>
            </a>
          </div>

          <div className="hidden items-center gap-2 text-[10px] font-bold tracking-[0.12em] text-[#E6B93F] lg:flex">
            {siteConfig.serviceStrip}
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div
        className={`bg-white transition-colors duration-500 ${
          scrolled
            ? "border-b border-slate-100"
            : "border-b border-slate-200"
        }`}
      >
        <div
          className={`container-custom flex items-center gap-5 transition-[height] duration-500 ease-in-out ${
            scrolled
              ? "h-[72px] md:h-[76px] xl:h-[82px]"
              : "h-[76px] md:h-[86px] xl:h-[94px]"
          }`}
        >
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="ml-auto hidden h-full items-center 2xl:flex">
            <div className="flex h-full items-center gap-6 2xl:gap-7">
              {navLinks.map((link) => {
                const active = isActive(link.href);

                /* PRODUCTS DROPDOWN */
                if (link.dropdown) {
                  return (
                    <div
                      key={link.href}
                      className="relative flex h-full items-center"
                      onMouseEnter={() => setProductsDropdownOpen(true)}
                      onMouseLeave={() => setProductsDropdownOpen(false)}
                    >
                      {/* Products Trigger */}
                      <Link
                        href={link.href}
                        className={`relative flex h-full items-center gap-1 whitespace-nowrap text-[13px] font-bold tracking-[0.02em] transition ${
                          active
                            ? "text-[#A97908]"
                            : "text-slate-700 hover:text-[#A97908]"
                        }`}
                      >
                        {link.label}

                        <ChevronDown
                          size={16}
                          strokeWidth={2.5}
                          className={`transition-transform duration-200 ${
                            productsDropdownOpen ? "rotate-180" : ""
                          }`}
                        />

                        {active && (
                          <span
                            className={`absolute left-0 h-[3px] w-full bg-primary-red transition-all duration-300 ${
                              scrolled ? "bottom-3" : "bottom-5"
                            }`}
                          />
                        )}
                      </Link>

                      {/* Dropdown */}
                      <div
                          className={`absolute left-0 top-full w-[320px] overflow-hidden rounded-b-xl border border-slate-200 bg-white shadow-[0_20px_45px_rgba(15,23,42,0.14)] transition-all duration-300 ${
                          productsDropdownOpen
                            ? "visible translate-y-0 opacity-100"
                            : "invisible -translate-y-2 opacity-0"
                        }`}
                      >
                        {/* Dropdown Header */}
                        <div className="border-b border-slate-100 px-6 py-5">
                          <p className="text-xs font-bold tracking-[0.18em] text-primary-red">
                            OUR ELEVATOR SOLUTIONS
                          </p>

                          <Link
                            href="/products"
                            className="mt-2 inline-flex text-base font-bold text-primary-blue-dark transition hover:text-primary-red"
                          >
                            View All Products →
                          </Link>
                        </div>

                        {/* Products List */}
                        <div className="py-2">
                          {featuredProducts.map((product) => {
                            const productActive =
                              pathname === `/products/${product.slug}`;

                            return (
                              <Link
                                key={product.slug}
                                href={`/products/${product.slug}`}
                                className={`group flex items-center justify-between px-6 py-3 text-sm font-semibold transition ${
                                  productActive
                                    ? "bg-slate-50 text-primary-red"
                                    : "text-slate-700 hover:bg-slate-50 hover:pl-7 hover:text-primary-red"
                                }`}
                              >
                                <span>{product.title}</span>

                                <span className="translate-x-0 text-lg transition-transform duration-200 group-hover:translate-x-1">
                                  →
                                </span>
                              </Link>
                            );
                          })}
                        </div>

                        {/* Bottom Accent */}
                        <div className="h-1 w-full bg-primary-red" />
                      </div>
                    </div>
                  );
                }

                /* NORMAL NAV LINKS */
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative flex h-full items-center whitespace-nowrap text-[13px] font-bold tracking-[0.02em] transition ${
                      active
                        ? "text-primary-red"
                        : "text-slate-700 hover:text-primary-red"
                    }`}
                  >
                    {link.label}

                    {active && (
                      <span
                        className={`absolute left-0 h-[3px] w-full bg-primary-red transition-all duration-300 ${
                          scrolled ? "bottom-3" : "bottom-5"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="ml-1 hidden h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#D4A017] bg-[#D4A017] px-5 text-[11px] font-extrabold tracking-[0.1em] text-[#0B1F44] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#E6B93F] hover:shadow-lg 2xl:flex"
          >
            <FileText size={17} />
            GET A QUOTE
          </Link>

          {/* Mobile / Tablet Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-primary-blue shadow-sm transition hover:border-[#D4A017] hover:text-[#9A6E08] 2xl:hidden"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DRAWER */}
      {mobileMenuOpen && (
        <>
          <button
            type="button"
            aria-label="Close navigation menu"
            className={`fixed inset-x-0 bottom-0 z-40 bg-slate-950/45 backdrop-blur-[2px] 2xl:hidden ${scrolled ? "top-[82px]" : "top-[142px]"}`}
            onClick={() => setMobileMenuOpen(false)}
          />

          <div
            className={`fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white shadow-[0_20px_50px_rgba(7,22,47,0.18)] 2xl:hidden ${scrolled ? "top-[68px]" : "top-[124px]"}`}
          >
            <nav className="container-custom flex h-full min-h-0 flex-col overflow-y-auto overscroll-contain pb-[calc(env(safe-area-inset-bottom)+24px)] pt-4">
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-[11px] font-extrabold tracking-[0.2em] text-[#A97908]">MENU</span>
                <span className="text-[10px] font-semibold tracking-[0.12em] text-slate-400">DEV ELEVATORS</span>
              </div>
              {navLinks.map((link) => {
                const active = isActive(link.href);
                if (link.dropdown) {
                  return (
                    <div key={link.href} className="border-b border-slate-100">
                      <div className="flex items-center gap-3">
                        <Link
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex-1 py-[17px] text-[14px] font-bold tracking-[0.045em] transition ${active ? "text-[#A97908]" : "text-slate-700 hover:text-[#A97908]"}`}
                        >
                          {link.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen((previous) => !previous)}
                          aria-label="Toggle product submenu"
                          aria-expanded={mobileProductsOpen}
                          className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 transition hover:bg-amber-50 hover:text-[#A97908]"
                        >
                          <ChevronDown size={19} className={`transition-transform duration-200 ${mobileProductsOpen ? "rotate-180" : ""}`} />
                        </button>
                      </div>
                      {mobileProductsOpen && (
                        <div className="mb-3 ml-3 border-l-2 border-[#D4A017] pl-3">
                          <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="block rounded-md bg-slate-50 px-4 py-3 text-xs font-extrabold tracking-wide text-[#0B1F44]">
                            VIEW ALL PRODUCTS
                          </Link>
                          {featuredProducts.map((product) => (
                            <Link
                              key={product.slug}
                              href={`/products/${product.slug}`}
                              onClick={() => { setMobileMenuOpen(false); setMobileProductsOpen(false); }}
                              className="block border-b border-slate-100 px-4 py-3 text-sm font-medium text-slate-600 transition hover:text-[#A97908]"
                            >
                              {product.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between border-b border-slate-100 py-[17px] text-[14px] font-bold tracking-[0.045em] transition ${active ? "text-[#A97908]" : "text-slate-700 hover:text-[#A97908]"}`}
                  >
                    {link.label}
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#D4A017]" />}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-6 mb-2 flex min-h-14 shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#D4A017] to-[#E6B93F] px-6 text-sm font-extrabold tracking-[0.08em] text-[#0B1F44] shadow-[0_8px_22px_rgba(212,160,23,0.22)] transition hover:-translate-y-0.5"
              >
                <FileText size={18} />
                GET A QUOTE
              </Link>
              <div className="mt-4 shrink-0 pt-4 text-center text-[10px] font-semibold tracking-[0.12em] text-slate-400">
                ELEVATING PEOPLE &amp; SPACES
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}