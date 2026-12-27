import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Elevator Spares & Components in Navi Mumbai",
  description: "Enquire about elevator control panels, doors, traction, safety parts, electrical components, cables, sensors and cabin components from DEV ELEVATORS.",
  alternates: { canonical: "/spares-components" },
  openGraph: { title: "Elevator Spares & Components in Navi Mumbai", description: "Enquire about elevator control panels, doors, traction, safety parts, electrical components, cables, sensors and cabin components from DEV ELEVATORS.", type: "website" },
};

import Link from "next/link";
import {
  ArrowRight,
  Cable,
  CheckCircle2,
  ChevronRight,
  CircuitBoard,
  Cog,
  DoorOpen,
  Gauge,
  Layers3,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const categories = [
  { number: "01", title: "Control Panels", description: "Control equipment and panel components for elevator operating systems.", icon: CircuitBoard },
  { number: "02", title: "Elevator Doors", description: "Door systems, operators and related components for elevator access.", icon: DoorOpen },
  { number: "03", title: "Traction & Drive", description: "Drive and traction-related components used in elevator systems.", icon: Cog },
  { number: "04", title: "Safety Components", description: "Safety-related parts that form an important part of elevator systems.", icon: ShieldCheck },
  { number: "05", title: "Electrical Components", description: "Electrical parts, wiring and control-related components for lift systems.", icon: Zap },
  { number: "06", title: "Cables & Suspension", description: "Cables and suspension-related components for applicable elevator systems.", icon: Cable },
  { number: "07", title: "Sensors & Switches", description: "Switches and sensing components used in elevator control and operation.", icon: Gauge },
  { number: "08", title: "Cabin & Interior", description: "Cabin finishes, fixtures and interior accessories for elevator spaces.", icon: Layers3 },
  { number: "09", title: "General Spares", description: "Other replacement parts and components based on equipment requirements.", icon: Wrench },
];

const selectionSteps = [
  "Share the elevator make, model and system details, if available.",
  "Describe the component or replacement part you need.",
  "Provide a photo or existing part reference where possible.",
  "Confirm compatibility and availability with the team before ordering.",
];

export default function SparesComponentsPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hello DEV ELEVATORS, I would like to enquire about elevator spares and components.")}`;

  return (
    <main className="bg-white">
      <section className="relative isolate overflow-hidden bg-[#07162F] py-20 sm:py-24 lg:py-28">
        <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-10 top-16 h-56 w-56 rounded-full border border-[#D4A017]/20" />
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#A9790A] via-[#F3D47B] to-[#A9790A]" />
        <div className="container-custom relative z-10">
          <div className="mb-12 flex items-center gap-2 text-xs font-semibold text-slate-300 sm:mb-16">
            <Link href="/" className="transition hover:text-[#E6B93F]">Home</Link>
            <ChevronRight size={14} />
            <span className="text-[#E6B93F]">Spares &amp; Components</span>
          </div>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-[#D4A017]" />
                <p className="text-xs font-extrabold tracking-[0.22em] text-[#E6B93F]">ELEVATOR SPARES &amp; COMPONENTS</p>
              </div>
              <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                The Right Components.{" "}
                <span className="text-[#E6B93F]">The Right Support.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-200 sm:text-lg sm:leading-8">
                Explore elevator component categories and speak with our team
                about replacement parts, compatibility and your equipment
                requirements.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:-translate-y-0.5 hover:bg-[#E6B93F]">
                  Enquire About Components <ArrowRight size={18} />
                </Link>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center border border-white/35 px-6 text-sm font-bold text-white transition hover:border-[#E6B93F] hover:text-[#E6B93F]">
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
            <div className="border border-white/15 bg-white/[0.05] p-7 backdrop-blur-sm sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#D4A017] text-[#0B1F44]"><Cog size={25} /></div>
              <p className="mt-6 text-xs font-extrabold tracking-[0.2em] text-[#E6B93F]">COMPONENT ASSISTANCE</p>
              <h2 className="mt-3 text-2xl font-extrabold leading-snug text-white">Identify the part your lift needs.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">Share your elevator details and component requirement so the team can help you check the next steps.</p>
              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/15 pt-6">
                <div><p className="text-sm font-extrabold text-white">Part enquiry</p><p className="mt-1 text-xs leading-5 text-slate-400">Describe the component</p></div>
                <div className="border-l border-white/15 pl-5"><p className="text-sm font-extrabold text-white">Compatibility</p><p className="mt-1 text-xs leading-5 text-slate-400">Confirm before ordering</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3"><span className="h-px w-10 bg-[#D4A017]" /><p className="text-xs font-extrabold tracking-[0.2em] text-[#9A6E08]">COMPONENT CATEGORIES</p><span className="h-px w-10 bg-[#D4A017]" /></div>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#0B1F44] sm:text-4xl lg:text-5xl">Explore Elevator <span className="text-[#9A6E08]">Spares &amp; Parts.</span></h2>
            <p className="mt-5 text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">Browse common component groups. The exact part, make, model and compatibility should be confirmed for each enquiry.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {categories.map(({ number, title, description, icon: Icon }) => (
              <article key={number} className="group relative overflow-hidden border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4A017]/70 hover:shadow-[0_16px_34px_rgba(11,31,68,.08)] sm:p-8">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#0B1F44] text-[#E6B93F] transition group-hover:bg-[#D4A017] group-hover:text-[#0B1F44]"><Icon size={23} /></div>
                  <span className="text-xs font-extrabold tracking-[0.18em] text-[#B88917]">{number}</span>
                </div>
                <h3 className="mt-7 text-xl font-extrabold text-[#0B1F44]">{title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-7 text-[#647084]">{description}</p>
                <Link href="/contact" className="mt-6 inline-flex items-center gap-2 border-t border-slate-200 pt-4 text-xs font-extrabold uppercase tracking-[0.12em] text-[#9A6E08] transition hover:text-[#0B1F44]">
                  Enquire <ArrowRight size={15} />
                </Link>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#D4A017] transition-all duration-300 group-hover:w-full" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <div className="flex items-center gap-3"><span className="h-px w-12 bg-[#D4A017]" /><p className="text-xs font-extrabold tracking-[0.2em] text-[#9A6E08]">HOW TO ENQUIRE</p></div>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#0B1F44] sm:text-4xl lg:text-5xl">Help Us Identify the <span className="text-[#9A6E08]">Right Part.</span></h2>
            <p className="mt-5 text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">A few equipment details can make component identification easier. Send the information you have and our team can guide the enquiry.</p>
            <Link href="/contact" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-md bg-[#0B1F44] px-6 text-sm font-extrabold text-white transition hover:bg-[#173665]">Contact Our Team <ArrowRight size={18} /></Link>
          </div>
          <div className="border border-slate-200 bg-[#F7F8FA] p-6 sm:p-9">
            <div className="space-y-5">
              {selectionSteps.map((step, index) => (
                <div key={step} className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4A017] text-xs font-extrabold text-[#0B1F44]">{index + 1}</span>
                  <p className="pt-1 text-sm leading-7 text-[#435066]">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-start gap-3 border-t border-slate-200 pt-6">
              <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#A9790A]" />
              <p className="text-xs leading-6 text-slate-500">Availability, suitability, compatibility and commercial terms are confirmed individually after reviewing the component requirement.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B1F44] py-16 sm:py-20">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-7 border border-white/10 bg-white/[0.04] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#E6B93F]">NEED A COMPONENT?</p>
              <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">Let’s discuss your elevator spare requirements.</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">Contact DEV ELEVATORS with your equipment details, part reference or a photo of the required component.</p>
              <p className="mt-4 text-xs font-bold tracking-wide text-slate-400">{siteConfig.phone} · {siteConfig.email}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:bg-[#E6B93F]">Send Enquiry <ArrowRight size={17} /></Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center border border-white/30 px-6 text-sm font-bold text-white transition hover:border-[#E6B93F] hover:text-[#E6B93F]">WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
