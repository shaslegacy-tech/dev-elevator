import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Headphones, ShieldCheck, Wrench } from "lucide-react";

const services = [
  { icon: ShieldCheck, title: "Preventive Maintenance", description: "Regular inspections and servicing to support safe and dependable elevator operation." },
  { icon: Headphones, title: "Dedicated Support", description: "Professional assistance when your elevator systems need attention." },
  { icon: Wrench, title: "Modernization Services", description: "Upgrade existing elevator systems with suitable modern solutions." },
];

export default function MaintenanceSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B1F44] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-32 top-0 h-[500px] w-[500px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-10 top-20 h-[380px] w-[380px] rounded-full border border-white/10" />
      <div className="container-custom relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-[#D4A017]" />
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E6B93F]">Maintenance &amp; Support</p>
          </div>
          <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-5xl">
            Keep Your Elevators{" "}
            <span className="text-[#E6B93F]">Running Smoothly.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            From routine inspections to modernization and professional support, DEV ELEVATORS provides maintenance solutions for different lift requirements.
          </p>
          <div className="mt-9 space-y-6">
            {services.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#E6B93F]/30 bg-white/[0.06] text-[#E6B93F]"><Icon size={20} /></div>
                <div><h3 className="font-extrabold text-white">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-400">{description}</p></div>
              </div>
            ))}
          </div>
          <Link href="/contact" className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:-translate-y-0.5 hover:bg-[#E6B93F]">
            Get Maintenance Support <ArrowRight size={18} />
          </Link>
        </div>
        <div className="relative mx-2 sm:mx-3">
          <div className="absolute -right-3 -top-3 h-full w-full border-r-2 border-t-2 border-[#D4A017] sm:-right-5 sm:-top-5 sm:border-r-4 sm:border-t-4" />
          <div className="relative h-[340px] overflow-hidden rounded-lg bg-[#07162F] sm:h-[440px] lg:h-[520px]">
            <Image src="/images/maintenance/elevator-maintenance.png" alt="Elevator maintenance service" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07162F]/75 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 bg-[#D4A017] px-6 py-4 text-[#0B1F44] sm:px-8 sm:py-6">
              <p className="text-xl font-extrabold sm:text-2xl">Maintenance</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] sm:text-xs">Care for your lift systems</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -right-2 hidden rounded-lg border border-slate-200 bg-white p-5 shadow-xl sm:block md:-right-5">
            <div className="flex items-center gap-3"><CheckCircle2 size={23} className="text-[#A97908]" /><div><p className="font-extrabold text-[#0B1F44]">Reliable Service</p><p className="mt-1 text-xs text-slate-500">Maintenance solutions</p></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
