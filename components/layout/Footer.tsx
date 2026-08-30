import React from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import { siteConfig } from "@/data/site";
import { featuredProducts } from "@/data/products";

const Footer = () => {
  const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Maintenance", href: "/maintenance" },
  { label: "Contact", href: "/contact" },
];

  const services = [
  ...featuredProducts.slice(0, 5).map((product) => ({
    label: product.title,
    href: `/products/${product.slug}`,
  })),
  {
    label: "Maintenance & Support",
    href: "/maintenance",
  },
];

  return (
    <footer className="bg-[#1d3354] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:py-24">

        {/* Main Footer */}
        <div className="grid gap-y-12 md:grid-cols-2 md:gap-x-16 md:gap-y-14 xl:grid-cols-[1.45fr_0.8fr_1fr_1.25fr] xl:gap-x-14">

          {/* Company Info */}
          <div className="border-b border-white/10 pb-10 md:border-b-0 md:pb-0">
            <Link
  href="/"
  aria-label="Dev Elevator Home"
  className="group inline-flex items-center gap-4"
>
  {/* Premium Logo Icon */}
  <div className="flex h-[82px] w-[78px] shrink-0 items-center justify-center">
    <Image
      src="/images/logo/dev-elevator-footer-icon.png"
      alt="Dev Elevator"
      width={78}
      height={94}
      className="h-auto max-h-[82px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
    />
  </div>

  {/* Logo Text */}
  <div className="flex flex-col justify-center">
    {/* DEV */}
    <div className="text-[28px] font-black leading-none tracking-tight text-primary-red">
      DEV
    </div>

    {/* ELEVATOR */}
    <div className="mt-1 text-[25px] font-extrabold leading-none tracking-wide text-white">
      ELEVATOR
    </div>

    {/* Premium Accent Line */}
    <div className="mt-3 h-[2px] w-full bg-gradient-to-r from-primary-red via-primary-red to-transparent" />

    {/* Tagline */}
    <div className="mt-2 whitespace-nowrap text-[7px] font-semibold leading-none tracking-[0.18em] text-slate-400">
      MOVE SAFELY, REACH EASILY
    </div>
  </div>
</Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300 sm:mt-6">
              Delivering reliable, safe and modern vertical mobility solutions
              for residential, commercial, healthcare and industrial spaces.
            </p>

            {/* Social Links */}
            {/* Social Links */}
<div className="mt-8 flex items-center gap-3">
  <a
    href={siteConfig.socialLinks.facebook}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
    className="group flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-primary-red hover:bg-primary-red hover:text-white hover:shadow-lg hover:shadow-red-500/20"
  >
    <FaFacebookF
      size={16}
      className="transition-transform duration-300 group-hover:scale-110"
    />
  </a>

  <a
    href={siteConfig.socialLinks.instagram}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    className="group flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-primary-red hover:bg-primary-red hover:text-white hover:shadow-lg hover:shadow-red-500/20"
  >
    <FaInstagram
      size={18}
      className="transition-transform duration-300 group-hover:scale-110"
    />
  </a>

  <a
    href={siteConfig.socialLinks.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="group flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-primary-red hover:bg-primary-red hover:text-white hover:shadow-lg hover:shadow-red-500/20"
  >
    <FaLinkedinIn
      size={17}
      className="transition-transform duration-300 group-hover:scale-110"
    />
  </a>
</div>
          </div>

          {/* Quick Links */}
          <div className="border-b border-white/10 py-10 md:border-b-0 md:py-0">
            <h3 className="text-[17px] font-bold tracking-[0.03em] text-white">
              Quick Links
            </h3>

            <div className="mt-5 h-[2px] w-11 bg-gradient-to-r from-primary-red to-primary-red/40" />

            <ul className="mt-7 space-y-2.5">
              {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex w-fit items-center gap-2 py-1 text-sm text-slate-300 transition hover:text-white"
                >
                  <ArrowUpRight
                    size={15}
                    className="text-red-500 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />

                  {link.label}
                </Link>
              </li>
            ))}
            </ul>
          </div>

          {/* Services */}
          <div className="border-b border-white/10 py-10 md:border-b-0 md:py-0">
            <h3 className="text-[17px] font-bold tracking-[0.03em] text-white">
              Our Services
            </h3>

            <div className="mt-5 h-[2px] w-11 bg-gradient-to-r from-primary-red to-primary-red/40" />

            <ul className="mt-7 space-y-2.5">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="group flex w-fit items-center gap-2 py-1 text-sm text-slate-300 transition hover:text-white"
                  >
                    <ArrowUpRight
                      size={15}
                      className="text-red-500 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />

                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="pt-10 md:pt-0">
            <h3 className="text-[17px] font-bold tracking-[0.03em] text-white">
              Contact Us
            </h3>

            <div className="mt-5 h-[2px] w-11 bg-gradient-to-r from-primary-red to-primary-red/40" />

            <div className="mt-7 space-y-5">

              {/* Phone */}
              <div className="flex gap-3">
                <Phone
                  size={18}
                  className="mt-1 shrink-0 text-red-500"
                />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Call Us
                  </p>

                  <a
                    href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                    className="mt-1 inline-block text-sm text-slate-300 transition hover:text-white"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-3">
                <Mail
                  size={18}
                  className="mt-1 shrink-0 text-red-500"
                />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Email Us
                  </p>

                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 inline-block text-sm text-slate-300 transition hover:text-white"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-3">
                <MapPin
                  size={18}
                  className="mt-1 shrink-0 text-red-500"
                />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Visit Us
                  </p>

                    <a
                      href={siteConfig.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm leading-6 text-slate-300 transition hover:text-white"
                    >
                      {siteConfig.address}
                    </a>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 border-t border-white/10 sm:my-12" />

        {/* Bottom Footer */}
        <div className="flex flex-col gap-6 text-sm text-slate-400 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          
          <p className="leading-6">
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-slate-300">
              DEV ELEVATOR
            </span>
            . All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/privacy-policy"
              className="transition duration-300 hover:text-white"
            >
              Privacy Policy
            </Link>

            <span className="hidden h-4 w-px bg-white/20 sm:block" />

            <Link
              href="/terms"
              className="transition duration-300 hover:text-white"
            >
              Terms & Conditions
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;