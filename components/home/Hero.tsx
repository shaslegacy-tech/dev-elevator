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
    <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#07162F] sm:min-h-[700px] lg:min-h-[760px]">
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero/elevator-hero.jpeg"
          alt="Contemporary elevator interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_center]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,22,47,.97)_0%,rgba(11,31,68,.88)_58%,rgba(11,31,68,.52)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(7,22,47,.38),transparent_45%)]" />
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[34%] border-l border-[#D4A017]/20 lg:block" />

      <div className="container-custom relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-4xl">
          <div className="inline-flex max-w-full items-start gap-3 border border-[#D4A017]/55 bg-[#0B1F44]/65 px-4 py-3 backdrop-blur-sm sm:items-center sm:px-5">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E6B93F] sm:mt-0" />
            <span className="text-[10px] font-bold leading-5 tracking-[0.12em] text-white sm:text-xs sm:tracking-[0.15em]">
              {siteConfig.descriptor}
            </span>
          </div>

          <p className="mt-8 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#E6B93F] sm:text-xs sm:tracking-[0.28em]">
            ELEVATING PEOPLE &amp; SPACES
          </p>
          <h1 className="mt-5 max-w-4xl text-[2.55rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
            Complete Elevator{" "}
            <span className="text-[#E6B93F]">Solutions for Every Space.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-7 text-slate-200 sm:mt-7 sm:text-lg sm:leading-8">
            Reliable lift solutions for residential, commercial and specialised spaces — from new installation and renovation to ongoing maintenance.
          </p>

          <div className="mt-7 grid gap-x-7 gap-y-3 sm:mt-8 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3 text-[13px] font-medium leading-6 text-slate-100 sm:text-sm">
                <CheckCircle2 size={18} className="shrink-0 text-[#E6B93F]" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link href="/contact" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md border border-[#D4A017] bg-[#D4A017] px-7 text-sm font-extrabold tracking-wide text-[#0B1F44] shadow-[0_12px_28px_rgba(0,0,0,.18)] transition hover:-translate-y-0.5 hover:bg-[#E6B93F]">
              Get a Quote <ArrowRight size={18} />
            </Link>
            <a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md border border-white/35 bg-white/[0.06] px-7 text-sm font-bold text-white backdrop-blur-sm transition hover:border-[#D4A017] hover:bg-white/10">
              <Phone size={18} className="text-[#E6B93F]" /> {siteConfig.phone}
            </a>
          </div>
          <p className="mt-7 max-w-3xl text-[10px] font-semibold leading-6 tracking-[0.12em] text-white/70 sm:text-xs sm:tracking-[0.15em]">
            {siteConfig.serviceStrip}
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#A9790A] via-[#F3D47B] to-[#A9790A]" />
    </section>
  );
}
