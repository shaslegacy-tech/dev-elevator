"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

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
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="relative z-50 w-full bg-white">
      {/* TOP BAR */}
      <div className="bg-primary-blue-dark text-white">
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
      <div className="border-b border-slate-200 bg-white">
        <div className="container-custom flex h-[72px] items-center gap-5 md:h-[82px] xl:h-[92px]">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="ml-auto hidden h-full items-center xl:flex">
            <div className="flex h-full items-center gap-6 2xl:gap-7">
              {navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative flex h-full items-center gap-1 whitespace-nowrap text-[13px] font-bold tracking-[0.02em] transition ${
                      active
                        ? "text-primary-red"
                        : "text-slate-700 hover:text-primary-red"
                    }`}
                  >
                    {link.label}

                    {link.dropdown && (
                      <ChevronDown
                        size={16}
                        strokeWidth={2.5}
                      />
                    )}

                    {active && (
                      <span className="absolute bottom-5 left-0 h-[3px] w-full bg-primary-red" />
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
            className="fixed inset-0 top-[116px] z-40 bg-slate-950/30 backdrop-blur-[1px] xl:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* MOBILE MENU */}
          <div className="absolute left-0 top-full z-50 w-full border-b border-slate-200 bg-white shadow-xl xl:hidden">
            <nav className="container-custom flex max-h-[calc(100vh-116px)] flex-col overflow-y-auto py-3">
              {navLinks.map((link) => {
                const active = isActive(link.href);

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

                    {link.dropdown && (
                      <ChevronDown
                        size={18}
                        className="text-slate-400"
                      />
                    )}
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