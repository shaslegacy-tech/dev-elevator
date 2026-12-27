import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lift Maintenance, AMC & Renovation in Navi Mumbai",
  description: "Enquire about elevator AMC, preventive maintenance, inspection, breakdown support, renovation and modernization from DEV ELEVATORS.",
  alternates: { canonical: "/maintenance" },
  openGraph: { title: "Lift Maintenance, AMC & Renovation in Navi Mumbai", description: "Enquire about elevator AMC, preventive maintenance, inspection, breakdown support, renovation and modernization from DEV ELEVATORS.", type: "website" },
};

import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ShieldCheck,
  Wrench,
  Settings,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const maintenanceServices = [
  { title: "Routine Maintenance", description: "Scheduled servicing and regular inspections to support smooth and dependable elevator operation.", icon: Wrench },
  { title: "Safety Inspections", description: "Professional checks focused on safe operation and identifying potential service requirements.", icon: ShieldCheck },
  { title: "Preventive Maintenance", description: "Planned maintenance to help identify potential issues before they affect elevator performance.", icon: Settings },
  { title: "Breakdown Support", description: "Technical assistance for unexpected issues, subject to service arrangements and availability.", icon: Zap },
  { title: "Component Support", description: "Inspection and support for essential elevator components and replacement requirements.", icon: ClipboardCheck },
  { title: "Performance Checks", description: "Periodic attention to elevator operation and service requirements.", icon: Activity },
];

const amcPlans = [
  { name: "Basic AMC", description: "Essential maintenance support for regular elevator servicing and routine operational checks.", features: ["Scheduled maintenance visits", "Routine elevator inspections", "Basic performance checks", "Standard service support"] },
  { name: "Standard AMC", description: "A maintenance option with preventive servicing and additional support requirements.", features: ["Basic AMC features", "Preventive maintenance checks", "Service support as agreed", "Detailed performance inspection", "Planned maintenance scheduling"], recommended: true },
  { name: "Comprehensive AMC", description: "Broader maintenance coverage for buildings requiring an expanded service arrangement.", features: ["Comprehensive maintenance scope", "Preventive servicing", "Breakdown support as agreed", "System condition checks", "Maintenance assistance"] },
];

const maintenanceBenefits = [
  { title: "Planned Servicing", description: "A structured approach to routine inspection and maintenance." },
  { title: "Preventive Attention", description: "Checks intended to identify potential service needs early." },
  { title: "Technical Assistance", description: "Support for maintenance questions and elevator service requirements." },
  { title: "Lifecycle Focus", description: "Ongoing care intended to support dependable equipment operation." },
];

export default function MaintenancePage() {
  const whatsapp = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hello DEV ELEVATORS, I would like to enquire about elevator maintenance and AMC services.")}`;

  return (
    <main className="bg-white">
      <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-[#07162F] sm:min-h-[500px]">
        <Image src="/images/maintenance/maintenance-hero.png" alt="Elevator maintenance and service" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-[#07162F]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07162F] via-[#07162F]/90 to-[#07162F]/35" />
        <div className="container-custom relative z-10 py-20 sm:py-24">
          <div className="mb-9 flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="transition hover:text-[#E6B93F]">Home</Link>
            <ChevronRight size={14} />
            <span className="text-[#E6B93F]">Maintenance &amp; AMC</span>
          </div>
          <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <div className="flex items-center gap-3"><span className="h-px w-12 bg-[#D4A017]" /><p className="text-xs font-extrabold tracking-[0.2em] text-[#E6B93F]">MAINTENANCE &amp; AMC SERVICES</p></div>
              <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">Keep Your Elevators <span className="text-[#E6B93F]">Moving Smoothly.</span></h1>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-200 sm:text-lg sm:leading-8">Maintenance, inspection and AMC options to support the dependable operation of your elevator systems.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:-translate-y-0.5 hover:bg-[#E6B93F]">Request AMC Enquiry <ArrowRight size={18} /></Link>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center border border-white/35 px-6 text-sm font-bold text-white transition hover:border-[#E6B93F] hover:text-[#E6B93F]">WhatsApp Us</a>
              </div>
            </div>
            <div className="border border-white/15 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#D4A017] text-[#0B1F44]"><ShieldCheck size={24} /></div>
              <h2 className="mt-5 text-xl font-extrabold text-white">Care for Your Lift Systems</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">Discuss the condition, usage and maintenance needs of your elevator with our team.</p>
              <div className="mt-6 h-px bg-white/15" />
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#E6B93F]">Installation • Renovation • Maintenance</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#A9790A] via-[#F3D47B] to-[#A9790A]" />
      </section>

      <section className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3"><span className="h-px w-12 bg-[#D4A017]" /><p className="text-xs font-extrabold tracking-[0.2em] text-[#9A6E08]">OUR MAINTENANCE SERVICES</p></div>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] text-[#0B1F44] sm:text-4xl lg:text-5xl">Reliable Care for <span className="text-[#9A6E08]">Every Stage.</span></h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">Explore maintenance services for different elevator systems and operating requirements.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {maintenanceServices.map(({ title, description, icon: Icon }, index) => (
              <article key={title} className="group border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4A017]/60 hover:shadow-[0_16px_34px_rgba(11,31,68,.08)] sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#0B1F44] text-[#E6B93F] transition group-hover:bg-[#D4A017] group-hover:text-[#0B1F44]"><Icon size={23} /></div>
                <p className="mt-6 text-xs font-extrabold tracking-[0.16em] text-[#B88917]">0{index + 1}</p>
                <h3 className="mt-2 text-xl font-extrabold text-[#0B1F44]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#647084]">{description}</p>
                <div className="mt-7 h-1 w-9 bg-[#D4A017] transition-all group-hover:w-16" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold tracking-[0.2em] text-[#9A6E08]">ANNUAL MAINTENANCE CONTRACTS</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#0B1F44] sm:text-4xl lg:text-5xl">AMC Options to Discuss.</h2>
            <p className="mt-5 text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">Maintenance scope, visit frequency, parts coverage and response arrangements should be confirmed in the service agreement for your elevator.</p>
          </div>
          <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:items-stretch">
            {amcPlans.map((plan) => (
              <article key={plan.name} className={`relative flex flex-col border p-7 transition duration-300 sm:p-8 ${plan.recommended ? "border-[#D4A017] bg-[#0B1F44] shadow-[0_18px_42px_rgba(11,31,68,.16)] lg:-translate-y-2" : "border-slate-200 bg-white hover:-translate-y-1 hover:border-[#D4A017]/60 hover:shadow-lg"}`}>
                {plan.recommended && <span className="absolute right-5 top-5 rounded-sm bg-[#D4A017] px-3 py-2 text-[10px] font-extrabold tracking-[0.14em] text-[#0B1F44]">POPULAR OPTION</span>}
                <div className={`flex h-12 w-12 items-center justify-center rounded-md text-sm font-extrabold ${plan.recommended ? "bg-white/10 text-[#E6B93F]" : "bg-[#0B1F44] text-[#E6B93F]"}`}>AMC</div>
                <h3 className={`mt-6 text-2xl font-extrabold ${plan.recommended ? "text-white" : "text-[#0B1F44]"}`}>{plan.name}</h3>
                <p className={`mt-3 min-h-[72px] text-sm leading-7 ${plan.recommended ? "text-slate-300" : "text-[#647084]"}`}>{plan.description}</p>
                <div className={`my-6 h-px ${plan.recommended ? "bg-white/15" : "bg-slate-200"}`} />
                <ul className="space-y-4">
                  {plan.features.map((feature) => <li key={feature} className="flex items-start gap-3"><Check size={17} className="mt-0.5 shrink-0 text-[#C99A20]" /><span className={`text-sm leading-6 ${plan.recommended ? "text-slate-200" : "text-[#596273]"}`}>{feature}</span></li>)}
                </ul>
                <Link href="/contact" className={`mt-auto inline-flex min-h-12 items-center justify-center gap-2 px-5 pt-4 text-xs font-extrabold uppercase tracking-[0.12em] transition ${plan.recommended ? "mt-8 bg-[#D4A017] text-[#0B1F44] hover:bg-[#E6B93F]" : "mt-8 border border-[#0B1F44]/20 text-[#0B1F44] hover:bg-[#0B1F44] hover:text-white"}`}>Enquire About This Plan <ArrowRight size={16} /></Link>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-slate-500">Plan names are indicative enquiry categories, not fixed packages or published prices. Final scope and commercial terms are subject to site assessment and written agreement.</p>
        </div>
      </section>

      <section className="overflow-hidden bg-[#0B1F44] py-16 sm:py-20 lg:py-24">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="flex items-center gap-3"><span className="h-px w-12 bg-[#D4A017]" /><p className="text-xs font-extrabold tracking-[0.2em] text-[#E6B93F]">WHY PLAN MAINTENANCE?</p></div>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">A Practical Approach to <span className="text-[#E6B93F]">Elevator Care.</span></h2>
            <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">Planned maintenance helps building owners keep track of service needs and make informed decisions about their elevator systems.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {maintenanceBenefits.map((benefit) => <div key={benefit.title} className="border-t border-white/15 pt-5"><div className="flex items-center gap-3"><CheckCircle2 size={20} className="text-[#E6B93F]" /><h3 className="font-extrabold text-white">{benefit.title}</h3></div><p className="mt-3 text-sm leading-7 text-slate-400">{benefit.description}</p></div>)}
            </div>
          </div>
          <div className="relative mx-2 sm:mx-3">
            <div className="absolute -right-3 -top-3 h-full w-full border-r-2 border-t-2 border-[#D4A017] sm:-right-5 sm:-top-5 sm:border-r-4 sm:border-t-4" />
            <div className="relative min-h-[340px] overflow-hidden rounded-lg bg-[#07162F] sm:min-h-[480px]">
              <Image src="/images/maintenance/maintenance-hero.png" alt="Elevator service and maintenance" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07162F]/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 bg-[#D4A017] px-6 py-4 text-[#0B1F44]"><p className="text-lg font-extrabold">Maintenance Support</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em]">For your elevator requirements</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-14 sm:py-16">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#9A6E08]">TALK TO OUR TEAM</p>
              <h2 className="mt-3 text-2xl font-extrabold text-[#0B1F44] sm:text-3xl">Need maintenance or AMC support?</h2>
              <p className="mt-3 text-sm leading-7 text-[#596273]">Share your elevator type, building location and service requirements to discuss a suitable maintenance arrangement.</p>
              <p className="mt-4 text-xs font-bold tracking-wide text-slate-500">{siteConfig.phone} · {siteConfig.email}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:bg-[#E6B93F]">Request an Enquiry <ArrowRight size={17} /></Link>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#0B1F44]/20 px-6 text-sm font-bold text-[#0B1F44] transition hover:bg-[#0B1F44] hover:text-white">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
