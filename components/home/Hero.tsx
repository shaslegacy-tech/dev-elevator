import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

const highlights = [
  "Passenger, home, goods & hospital lifts",
  "New installation and renovation",
  "AMC and maintenance services",
];

export default function Hero() {
  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-primary-blue-dark">
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero/elevator-hero.jpeg"
          alt="Modern elevator interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-blue-dark via-primary-blue-dark/90 to-primary-blue-dark/45" />
      <div className="absolute -right-28 top-16 -z-10 h-[440px] w-[440px] rounded-full border border-white/10" />
      <div className="absolute -right-12 top-32 -z-10 h-[310px] w-[310px] rounded-full border border-primary-red/40" />

      <div className="container-custom flex min-h-[680px] items-center py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 border border-primary-red/50 bg-white/5 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-primary-red" />
            <span className="text-[10px] font-bold tracking-[0.19em] text-white sm:text-xs">
              {siteConfig.descriptor}
            </span>
          </div>

          <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.24em] text-primary-red">
            Welcome to DEV ELEVATORS
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Moving People.
            <br />
            <span className="text-primary-red">Building Confidence.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            Complete lift solutions for residential, commercial and specialised buildings — from new installation and renovation to dependable maintenance.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm font-medium text-slate-100">
                <CheckCircle2 size={18} className="shrink-0 text-primary-red" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="inline-flex min-h-14 items-center gap-3 bg-primary-red px-7 text-sm font-extrabold text-primary-blue-dark shadow-xl transition hover:-translate-y-1 hover:bg-primary-red-dark">
              Request a Quote <ArrowRight size={18} />
            </Link>
            <a href={`tel:${siteConfig.phoneRaw}`} className="inline-flex min-h-14 items-center gap-3 border border-white/35 bg-white/5 px-7 text-sm font-bold text-white backdrop-blur-sm transition hover:border-primary-red hover:bg-white/10">
              <Phone size={18} /> {siteConfig.phone}
            </a>
          </div>
          <p className="mt-7 text-xs font-semibold tracking-[0.16em] text-white/65">
            {siteConfig.serviceStrip}
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-full bg-primary-red" />
      <a
        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hello DEV ELEVATORS, I would like to enquire about your lift services.")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire with DEV ELEVATORS on WhatsApp"
        className="absolute bottom-7 right-7 z-10 hidden h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 md:flex"
      >
        <MessageCircle size={22} />
      </a>
    </section>
  );
}