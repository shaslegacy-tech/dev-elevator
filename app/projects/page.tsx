import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Elevator Project Gallery | DEV ELEVATORS Navi Mumbai",
  description: "Explore illustrative elevator application concepts for residential, commercial, healthcare and home environments. Contact DEV ELEVATORS to discuss your project.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Elevator Project Gallery | DEV ELEVATORS Navi Mumbai", description: "Explore illustrative elevator application concepts for residential, commercial, healthcare and home environments. Contact DEV ELEVATORS to discuss your project.", type: "website" },
};

"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  MapPin,
} from "lucide-react";

const projectCategories = [
  "All Projects",
  "Residential",
  "Commercial",
  "Healthcare",
  "Home Elevators",
];

const projects = [
  {
    title: "Modern Residential Elevator",
    category: "Residential",
    location: "Residential Building",
    image: "/images/projects/project-1.png",
    description: "A lift solution planned around the movement needs of a residential building.",
  },
  {
    title: "Commercial Building Elevator",
    category: "Commercial",
    location: "Commercial Space",
    image: "/images/projects/project-2.png",
    description: "Elevator options for offices, business spaces and commercial properties.",
  },
  {
    title: "Hospital Elevator Installation",
    category: "Healthcare",
    location: "Healthcare Facility",
    image: "/images/projects/project-3.png",
    description: "Lift solutions that consider access and movement needs in healthcare environments.",
  },
  {
    title: "Premium Home Elevator",
    category: "Home Elevators",
    location: "Private Residence",
    image: "/images/projects/project-4.png",
    description: "A home elevator concept designed to complement private living spaces.",
  },
  {
    title: "Apartment Mobility Solution",
    category: "Residential",
    location: "Apartment Complex",
    image: "/images/projects/project-5.png",
    description: "Residential vertical mobility options for multi-storey apartment buildings.",
  },
  {
    title: "Corporate Elevator Project",
    category: "Commercial",
    location: "Office Building",
    image: "/images/projects/project-6.png",
    description: "Elevator solutions for everyday movement in corporate environments.",
  },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const filteredProjects = useMemo(
    () =>
      activeCategory === "All Projects"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  return (
    <main className="bg-white">
      <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-[#07162F] sm:min-h-[500px]">
        <Image
          src="/images/projects/projects-hero.png"
          alt="Elevator interior and project environment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#07162F]/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07162F] via-[#07162F]/90 to-[#07162F]/35" />
        <div className="container-custom relative z-10 py-20 sm:py-24">
          <div className="max-w-4xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E6B93F]">
              Project Gallery
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Elevating Spaces.{" "}
              <span className="text-[#E6B93F]">Supporting Every Journey.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-200 sm:text-lg sm:leading-8">
              Explore elevator project examples across residential, commercial,
              healthcare and private home environments.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:-translate-y-0.5 hover:bg-[#E6B93F]"
              >
                Discuss Your Project <ArrowRight size={18} />
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/35 px-6 text-sm font-bold text-white transition hover:border-[#E6B93F] hover:text-[#E6B93F]"
              >
                Explore Products
              </Link>
            </div>
            <div className="mt-9 flex items-center gap-2 text-xs font-semibold text-slate-300">
              <Link href="/" className="transition hover:text-[#E6B93F]">Home</Link>
              <ChevronRight size={14} />
              <span className="text-[#E6B93F]">Projects</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#A9790A] via-[#F3D47B] to-[#A9790A]" />
      </section>

      <section className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#D4A017]" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">
                Explore Our Work
              </p>
              <span className="h-px w-10 bg-[#D4A017]" />
            </div>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1F44] sm:text-4xl md:text-5xl">
              Solutions for{" "}
              <span className="text-[#9A6E08]">Different Spaces.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">
              Browse the gallery by application and explore the types of
              elevator environments we work with.
            </p>
          </div>

          <div className="mt-9 flex gap-2 overflow-x-auto pb-3 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
            {projectCategories.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-11 shrink-0 rounded-md border px-5 text-xs font-extrabold tracking-wide transition sm:text-sm ${
                    selected
                      ? "border-[#D4A017] bg-[#0B1F44] text-white shadow-md"
                      : "border-slate-200 bg-white text-[#435066] hover:border-[#D4A017] hover:text-[#0B1F44]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex items-center justify-between border-b border-slate-200 pb-4 text-xs text-slate-500">
            <span>
              Showing <strong className="text-[#0B1F44]">{filteredProjects.length}</strong>{" "}
              {filteredProjects.length === 1 ? "item" : "items"}
            </span>
            <span className="font-semibold text-[#9A6E08]">{activeCategory}</span>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <article
                key={project.title}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_8px_24px_rgba(11,31,68,.04)] transition duration-300 hover:-translate-y-1 hover:border-[#D4A017]/60 hover:shadow-[0_18px_38px_rgba(11,31,68,.11)]"
              >
                <div className="relative h-60 overflow-hidden bg-[#07162F] sm:h-64">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07162F]/75 via-transparent to-[#07162F]/10" />
                  <span className="absolute left-5 top-5 rounded-sm border border-[#E6B93F]/70 bg-[#0B1F44]/90 px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F3D47B]">
                    {project.category}
                  </span>
                  <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-md bg-[#D4A017] text-[#0B1F44]">
                    <span className="text-xs font-extrabold">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <MapPin size={14} className="shrink-0 text-[#A97908]" />
                    {project.location}
                  </div>
                  <h3 className="mt-3 text-xl font-extrabold leading-snug text-[#0B1F44] transition group-hover:text-[#9A6E08]">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#647084]">
                    {project.description}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex min-h-11 items-center justify-between border-t border-slate-200 pt-4 text-xs font-extrabold uppercase tracking-[0.12em] text-[#9A6E08] transition hover:text-[#0B1F44]"
                  >
                    Enquire About a Similar Project <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="mt-10 rounded-lg border border-slate-200 bg-white px-6 py-16 text-center">
              <Building2 size={32} className="mx-auto text-[#B88917]" />
              <p className="mt-4 font-bold text-[#0B1F44]">No gallery items in this category yet.</p>
              <button
                type="button"
                onClick={() => setActiveCategory("All Projects")}
                className="mt-4 text-sm font-bold text-[#9A6E08] underline underline-offset-4"
              >
                View all items
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#0B1F44] py-16 sm:py-20">
        <div className="container-custom">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E6B93F]">
                From Planning to Support
              </p>
              <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl">
                A Considered Approach to Every Lift Requirement.
              </h2>
              <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                Building layout, usage and service needs all matter when
                considering an elevator. Discuss your requirements with
                DEV ELEVATORS to explore a suitable next step.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:-translate-y-0.5 hover:bg-[#E6B93F]"
              >
                Talk to Our Team <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Understand the building and its usage",
                "Review the lift category and site needs",
                "Discuss installation or renovation",
                "Plan maintenance and ongoing support",
              ].map((item, index) => (
                <div key={item} className="flex items-start gap-4 border border-white/10 bg-white/[0.045] p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4A017] text-xs font-extrabold text-[#0B1F44]">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-sm font-semibold leading-6 text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-14 sm:py-16">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#9A6E08]">
                <CheckCircle2 size={16} /> Start Your Enquiry
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-[#0B1F44] sm:text-3xl">
                Have an elevator project in mind?
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#596273]">
                Tell us about your building and lift requirements. Our team can
                help you discuss the available options.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:bg-[#E6B93F]"
            >
              Request a Quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
