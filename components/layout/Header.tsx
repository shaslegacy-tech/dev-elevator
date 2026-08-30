"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { featuredProducts } from "@/data/products";

import {
  ChevronDown,
  Clock3,
  FileText,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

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

    return () => {
      document.body.style.overflow = "";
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
          className={`overflow-hidden bg-primary-blue-dark text-white transition-[max-height,opacity,transform] duration-500 ease-in-out ${
            scrolled
              ? "max-h-0 -translate-y-1 opacity-0"
              : "max-h-12 translate-y-0 opacity-100"
          }`}
        >
        <div className="container-custom flex h-11 items-center justify-between sm:h-12">
          {/* Contact */}
          <div className="flex min-w-0 items-center gap-4 sm:gap-6">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 whitespace-nowrap text-xs text-slate-200 transition hover:text-white sm:text-sm"
            >
              <Phone size={16} />
              <span>{siteConfig.phone}</span>
            </a>

            <div className="hidden h-5 w-px bg-white/25 sm:block" />

            <a
              href={`mailto:${siteConfig.email}`}
              className="hidden items-center gap-2 text-sm text-slate-200 transition hover:text-white md:flex"
            >
              <Mail size={17} />
              <span>{siteConfig.email}</span>
            </a>
          </div>

          {/* Hours + Social */}
          <div className="flex shrink-0 items-center gap-4 sm:gap-6">
            <div className="hidden items-center gap-2 text-sm text-slate-200 lg:flex">
              <Clock3 size={17} />
              <span>{siteConfig.businessHours}</span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <a
                href={siteConfig.socialLinks.facebook}
                aria-label="Facebook"
                className="text-slate-200 transition hover:text-primary-red"
              >
                <FaFacebookF size={14} />
              </a>

              <a
                href={siteConfig.socialLinks.instagram}
                aria-label="Instagram"
                className="text-slate-200 transition hover:text-primary-red"
              >
                <FaInstagram size={15} />
              </a>

              <a
                href={siteConfig.socialLinks.linkedin}
                aria-label="LinkedIn"
                className="text-slate-200 transition hover:text-primary-red"
              >
                <FaLinkedinIn size={15} />
              </a>

              <a
                href={siteConfig.socialLinks.youtube}
                aria-label="YouTube"
                className="hidden text-slate-200 transition hover:text-primary-red sm:block"
              >
                <FaYoutube size={15} />
              </a>
            </div>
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
              : "h-[78px] md:h-[88px] xl:h-[100px]"
          }`}
        >
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="ml-auto hidden h-full items-center xl:flex">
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
                            ? "text-primary-red"
                            : "text-slate-700 hover:text-primary-red"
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
            className="ml-1 hidden h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-primary-red px-5 text-[12px] font-bold text-white shadow-md transition hover:bg-primary-red-dark hover:shadow-lg 2xl:flex"
          >
            <FileText size={17} />
            GET A QUOTE
          </Link>

          {/* Mobile / Tablet Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-slate-200 text-primary-blue transition hover:border-primary-red hover:text-primary-red xl:hidden"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {mobileMenuOpen && (
        <>
          <div
            className={`fixed inset-x-0 bottom-0 z-40 bg-slate-950/30 backdrop-blur-[1px] xl:hidden ${
              scrolled
                ? "top-[68px]"
                : "top-[116px]"
            }`}
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* MOBILE MENU */}
          <div className="absolute left-0 top-full z-50 w-full border-b border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.14)] xl:hidden">
            <nav
              className={`container-custom flex flex-col overflow-y-auto py-3 ${
                scrolled
                  ? "max-h-[calc(100vh-68px)]"
                  : "max-h-[calc(100vh-116px)]"
              }`}
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);

                /* MOBILE PRODUCTS ACCORDION */
                if (link.dropdown) {
                  return (
                    <div
                      key={link.href}
                      className="border-b border-slate-100"
                    >
                      {/* Products Toggle */}
                      <button
                        type="button"
                        onClick={() =>
                          setMobileProductsOpen((previous) => !previous)
                        }
                        className={`flex w-full items-center justify-between py-4 text-left text-sm font-bold transition ${
                          active
                            ? "text-primary-red"
                            : "text-slate-700 hover:text-primary-red"
                        }`}
                        aria-expanded={mobileProductsOpen}
                      >
                        {link.label}

                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-200 ${
                            mobileProductsOpen
                              ? "rotate-180 text-primary-red"
                              : "text-slate-400"
                          }`}
                        />
                      </button>

                      {/* Expandable Products */}
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ${
                          mobileProductsOpen
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-4 pl-4">
                            {/* View All */}
                            <Link
                              href="/products"
                              onClick={() => setMobileMenuOpen(false)}
                              className="mb-2 flex items-center justify-between border-l-2 border-primary-red bg-slate-50 px-4 py-3 text-xs font-bold tracking-wide text-primary-blue-dark"
                            >
                              VIEW ALL PRODUCTS

                              <span className="text-primary-red">
                                →
                              </span>
                            </Link>

                            {/* Product List */}
                            <div className="space-y-1">
                              {featuredProducts.map((product) => {
                                const productActive =
                                  pathname === `/products/${product.slug}`;

                                return (
                                  <Link
                                    key={product.slug}
                                    href={`/products/${product.slug}`}
                                    onClick={() => {
                                      setMobileMenuOpen(false);
                                      setMobileProductsOpen(false);
                                    }}
                                    className={`flex items-center justify-between px-4 py-3 text-sm font-medium transition ${
                                      productActive
                                        ? "bg-slate-50 text-primary-red"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-primary-red"
                                    }`}
                                  >
                                    <span>{product.title}</span>

                                    <span className="text-base">
                                      →
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                /* NORMAL MOBILE LINKS */
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between border-b border-slate-100 py-4 text-sm font-bold transition ${
                      active
                        ? "text-primary-red"
                        : "text-slate-700 hover:text-primary-red"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-5 flex h-12 items-center justify-center gap-2 rounded-md bg-primary-red px-6 text-sm font-bold text-white transition hover:bg-primary-red-dark"
              >
                <FileText size={18} />
                GET A QUOTE
              </Link>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}