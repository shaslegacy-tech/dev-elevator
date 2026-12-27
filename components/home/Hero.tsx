import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

const highlights = [
  "Passenger, home, goods & hospital lifts",
  "New installation and renovation",
  "AMC, maintenance and modernization",
];

export default function Hero() {
  return (
    <section className="relative isolate min-h-[650px] overflow-hidden bg-[#07162F] lg:min-h-[700px]">
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero/elevator-hero.jpeg"
          alt="Contemporary elevator interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,22,47,.98)_0%,rgba(11,31,68,.91)_44%,rgba(11,31,68,.46)_100%)]" />
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[38%] border-l border-[#D4A017]/20 lg:block" />
      <div className="container-custom flex min-h-[650px] items-center py-20 lg:min-h-[700px]">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 border border-[#D4A017]/55 bg-[#0B1F44]/50 px-4 py-2.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#D4A017]" />
            <span className="text-[10px] font-bold tracking-[0.14em] text-white sm:text-xs">
              {siteConfig.descriptor}
            </span>
          </div>

          <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.25em] text-[#E6B93F]">
            ELEVATING PEOPLE &amp; SPACES
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.35rem]">
            Complete Elevator
            <br />
            <span className="text-[#E6B93F]">Solutions for Every Space.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            Reliable lift solutions for residential, commercial and specialised spaces — from new installation and renovation to ongoing maintenance.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm font-medium text-slate-100">
                <CheckCircle2 size={18} className="shrink-0 text-[#D4A017]" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="inline-flex min-h-14 items-center gap-3 rounded-sm border border-[#D4A017] bg-[#D4A017] px-7 text-sm font-extrabold text-[#0B1F44] shadow-xl transition hover:-translate-y-1 hover:bg-[#E6B93F]">
              Get a Quote <ArrowRight size={18} />
            </Link>
            <a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex min-h-14 items-center gap-3 rounded-sm border border-white/40 bg-white/5 px-7 text-sm font-bold text-white backdrop-blur-sm transition hover:border-[#D4A017] hover:bg-white/10">
              <Phone size={18} /> {siteConfig.phone}
            </a>
          </div>
          <p className="mt-7 text-xs font-semibold tracking-[0.13em] text-white/65">
            {siteConfig.serviceStrip}
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#D4A017] via-[#F3D47B] to-[#A9790A]" />
    </section>
  );
}
