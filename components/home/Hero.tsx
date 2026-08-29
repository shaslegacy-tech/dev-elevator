import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react";

import { siteConfig } from "@/data/site";

const highlights = [
  "Modern Elevator Solutions",
  "Professional Installation",
  "Reliable Maintenance Support",
];

export default function Hero() {
  return (
    <section className="py-16 md:py-20 lg:py-24 relative min-h-[760px] overflow-hidden bg-primary-blue-dark">
         <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/elevator-hero.jpeg"
          alt="Modern premium elevator"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Main dark overlay */}
        <div className="absolute inset-0 bg-primary-blue-dark/65" />

        {/* Left gradient for readable content */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-blue-dark via-primary-blue-dark/85 to-primary-blue-dark/15" />

        {/* Bottom overlay */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-primary-blue-dark/80 to-transparent" />
      </div>

      {/* Decorative Shapes */}
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full border border-white/10" />
      <div className="absolute -right-10 top-32 h-72 w-72 rounded-full border border-white/10" />

      {/* Hero Content */}
      <div className="container-custom relative z-10 flex min-h-[760px] items-center py-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-primary-red" />

            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-red-300">
              Welcome to Dev Elevator
            </p>
          </div>

          {/* Heading */}
          <h1 className="mt-7 text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Elevating Your
            <br />

            <span className="text-blue-200">
              World with Confidence.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            We provide high-quality, safe and reliable elevator solutions
            for residential, commercial and industrial buildings — designed
            for smooth performance and long-term reliability.
          </p>

          {/* Highlights */}
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm font-medium text-slate-200"
              >
                <CheckCircle2
                  size={18}
                  className="shrink-0 text-red-400"
                />

                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="inline-flex min-h-[54px] items-center gap-3 rounded-md bg-primary-red px-7 text-sm font-bold text-white shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:bg-primary-red-dark"
            >
              Explore Products
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-[54px] items-center gap-3 rounded-md border border-white/40 bg-white/5 px-7 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-primary-blue"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Contact Buttons */}
      <div className="absolute bottom-8 right-6 z-20 flex flex-col gap-3">
        {/* Call */}
        <a
          href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
          aria-label="Call Dev Elevator"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-red text-white shadow-xl transition hover:-translate-y-1 hover:bg-primary-red-dark"
        >
          <Phone size={22} />
        </a>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${siteConfig.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-primary-blue shadow-xl transition hover:-translate-y-1"
        >
          <MessageCircle size={23} />
        </a>
      </div>

      {/* Bottom red accent */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-primary-red" />
            </div>
    </section>
  );
}