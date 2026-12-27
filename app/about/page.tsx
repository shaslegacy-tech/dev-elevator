import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About DEV ELEVATORS | Lift Contractors in Navi Mumbai",
  description: "Learn about DEV ELEVATORS, providing passenger, home, goods and hospital lift installation, renovation and maintenance services in Ulwe and Navi Mumbai.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About DEV ELEVATORS | Lift Contractors in Navi Mumbai", description: "Learn about DEV ELEVATORS, providing passenger, home, goods and hospital lift installation, renovation and maintenance services in Ulwe and Navi Mumbai.", type: "website" },
};

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  ShieldCheck,
  Target,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const capabilities = [
  { title: "Passenger Lifts", description: "Lift solutions for residential and commercial buildings." },
  { title: "Home Lifts", description: "Convenient vertical mobility solutions for private homes." },
  { title: "Goods Lifts", description: "Practical lift solutions for moving goods between floors." },
  { title: "Hospital Lifts", description: "Lift solutions designed around healthcare building requirements." },
];

const services = [
  "New lift installation",
  "Existing lift renovation",
  "AMC and maintenance",
  "Lift modernization",
  "Spares and components",
  "Project consultation",
];

export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="relative isolate flex min-h-[390px] items-center overflow-hidden bg-[#07162F] sm:min-h-[460px]">
        <Image
          src="/images/about/about-hero.png"
          alt="Modern elevator interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 -z-0 bg-[linear-gradient(90deg,rgba(7,22,47,.96)_0%,rgba(7,22,47,.84)_55%,rgba(7,22,47,.35)_100%)]" />
        <div className="container-custom relative z-10 py-20 sm:py-24">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E6B93F]">About {siteConfig.name}</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Elevating Every Journey.{" "}
            <span className="text-[#E6B93F]">Building Confidence.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-200 sm:text-lg sm:leading-8">
            Lift installation, renovation and maintenance solutions for residential, commercial and specialised spaces.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="transition hover:text-[#E6B93F]">Home</Link>
            <span className="text-[#E6B93F]">/</span>
            <span className="text-white">About Us</span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#A9790A] via-[#F3D47B] to-[#A9790A]" />
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-2 sm:mx-3">
            <div className="absolute -right-3 -top-3 h-full w-full border-r-2 border-t-2 border-[#D4A017] sm:-right-5 sm:-top-5 sm:border-r-4 sm:border-t-4" />
            <div className="relative min-h-[320px] overflow-hidden rounded-lg bg-slate-100 sm:min-h-[470px]">
              <Image
                src="/images/about/about-company.png"
                alt="Elevator installation and engineering"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-[#D4A017]" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">Who We Are</p>
            </div>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1F44] sm:text-4xl lg:text-5xl">
              Vertical Mobility,{" "}
              <span className="text-[#9A6E08]">Handled with Care.</span>
            </h2>
            <p className="mt-6 text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">
              {siteConfig.name} provides elevator solutions for buildings with different uses and requirements. Our work covers new lift installation, renovation, maintenance and modernization.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">
              We understand that every building has its own space, usage and movement needs. We focus on understanding those requirements and helping customers identify a suitable lift solution.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Solutions for different building types",
                "Installation and renovation services",
                "Maintenance and AMC support",
                "Spares and component assistance",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#B88917]" />
                  <span className="text-sm font-semibold leading-6 text-[#26354B]">{item}</span>
                </div>
              ))}
            </div>
            <Link href="/contact" className="mt-9 inline-flex min-h-12 items-center gap-3 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:-translate-y-0.5 hover:bg-[#E6B93F]">
              Discuss Your Requirements <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">Our Lift Range</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F44] sm:text-4xl lg:text-5xl">
              Solutions for Different Spaces.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">
              Explore the lift categories we work with across residential, commercial and specialised environments.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {capabilities.map((item, index) => (
              <article key={item.title} className="group border border-slate-200 bg-white p-6 shadow-[0_8px_24px_rgba(11,31,68,.04)] transition hover:-translate-y-1 hover:border-[#D4A017]/60 hover:shadow-[0_16px_34px_rgba(11,31,68,.09)] sm:p-7">
                <span className="text-xs font-extrabold tracking-[0.16em] text-[#B88917]">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-extrabold text-[#0B1F44]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#647084]">{item.description}</p>
                <div className="mt-6 h-1 w-10 bg-[#D4A017] transition-all group-hover:w-16" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0B1F44] py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E6B93F]">Our Approach</p>
              <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
                The Right Support at{" "}
                <span className="text-[#E6B93F]">Every Stage.</span>
              </h2>
              <p className="mt-6 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                From planning a new installation to caring for an existing lift, we offer services that address key stages of an elevator’s lifecycle.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <div className="flex items-center gap-3 border border-white/15 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-white"><Target size={19} className="text-[#E6B93F]" /> Requirement-led</div>
                <div className="flex items-center gap-3 border border-white/15 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-white"><ShieldCheck size={19} className="text-[#E6B93F]" /> Safety-focused</div>
                <div className="flex items-center gap-3 border border-white/15 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-white"><Wrench size={19} className="text-[#E6B93F]" /> Service-oriented</div>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((service, index) => (
                <div key={service} className="flex items-center gap-4 border border-white/10 bg-white/[0.045] p-5 transition hover:border-[#D4A017]/60 hover:bg-white/[0.08]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4A017] text-xs font-extrabold text-[#0B1F44]">{index + 1}</span>
                  <span className="text-sm font-semibold leading-6 text-white">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="grid gap-5 md:grid-cols-2">
            <article className="relative overflow-hidden rounded-lg bg-[#07162F] p-7 text-white sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#D4A017] text-[#0B1F44]"><Target size={24} /></div>
              <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E6B93F]">Our Mission</p>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Dependable Mobility for Every Building.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                To provide suitable elevator solutions with attention to safety, quality workmanship and dependable service.
              </p>
            </article>
            <article className="relative overflow-hidden rounded-lg border border-slate-200 bg-[#F7F8FA] p-7 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#0B1F44] text-[#E6B93F]"><Eye size={24} /></div>
              <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">Our Vision</p>
              <h2 className="mt-3 text-2xl font-extrabold text-[#0B1F44] sm:text-3xl">A Better Way to Move Between Floors.</h2>
              <p className="mt-4 text-sm leading-7 text-[#596273]">
                To be a trusted elevator services partner by supporting customers with practical solutions and consistent attention to their building needs.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-14 sm:py-16">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">Let’s Talk</p>
              <h2 className="mt-3 text-2xl font-extrabold text-[#0B1F44] sm:text-3xl">Looking for an elevator solution?</h2>
              <p className="mt-3 text-sm leading-7 text-[#596273]">Contact our team to discuss your building, lift type and service requirements.</p>
            </div>
            <Link href="/contact" className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:bg-[#E6B93F]">
              Contact DEV ELEVATORS <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
