"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Images,
} from "lucide-react";

export default function ProjectsPage() {
    const projectCategories = [
    "All Projects",
    "Residential",
    "Commercial",
    "Healthcare",
    "Home Elevators",
    ];

    const [activeCategory, setActiveCategory] = useState("All Projects");

    const projects = [
        {
            title: "Modern Residential Elevator",
            category: "Residential",
            location: "Residential Building",
            image: "/images/projects/project-1.png",
        },
        {
            title: "Commercial Building Elevator",
            category: "Commercial",
            location: "Commercial Space",
            image: "/images/projects/project-2.png",
        },
        {
            title: "Hospital Elevator Installation",
            category: "Healthcare",
            location: "Healthcare Facility",
            image: "/images/projects/project-3.png",
        },
        {
            title: "Premium Home Elevator",
            category: "Home Elevators",
            location: "Private Residence",
            image: "/images/projects/project-4.png",
        },
        {
            title: "Apartment Mobility Solution",
            category: "Residential",
            location: "Apartment Complex",
            image: "/images/projects/project-5.png",
        },
        {
            title: "Corporate Elevator Project",
            category: "Commercial",
            location: "Office Building",
            image: "/images/projects/project-6.png",
        },
    ];

    const featuredProject = {
        category: "Residential Project",
        title: "Modern Elevator Installation for Everyday Mobility",
        description:
            "A thoughtfully planned elevator solution designed to support smooth vertical movement while complementing the building's modern architectural environment.",
        image: "/images/projects/project-1.png",
        highlights: [
            "Designed for residential building requirements",
            "Smooth and dependable vertical mobility",
            "Modern elevator cabin and finish",
            "Professional installation approach",
        ],
    };

    const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );
  return (
    <main>
      {/* PROJECTS HERO */}
      <section className="relative min-h-[500px] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/images/projects/projects-hero.png"
          alt="DEV ELEVATOR completed elevator projects"
          fill
          priority
          className="object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-primary-blue-dark/85" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-blue-dark via-primary-blue-dark/90 to-primary-blue-dark/45" />

        {/* Decorative Accent */}
        <div className="absolute bottom-0 left-0 h-1 w-40 bg-primary-red" />

        {/* Content */}
        <div className="container-custom relative z-10 flex min-h-[500px] flex-col justify-center py-24">
          {/* Breadcrumb */}
          <div className="mb-12 flex items-center gap-2 text-sm">
            <Link
              href="/"
              className="font-medium text-slate-300 transition hover:text-white"
            >
              Home
            </Link>

            <ChevronRight
              size={16}
              className="text-slate-500"
            />

            <span className="text-primary-red">
              Projects
            </span>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:items-end">
            {/* Left Content */}
            <div>
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-primary-red" />

                <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                  OUR PROJECTS
                </span>
              </div>

              {/* Heading */}
              <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
                Elevating Spaces.
                <br />

                <span className="text-slate-300">
                  Delivering Reliable Solutions.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                Explore a selection of our elevator installation and mobility
                projects designed to support residential, commercial and
                specialized building requirements.
              </p>
            </div>

            {/* Right Info Card */}
            <div className="border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary-red text-white">
                  <Building2 size={24} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Diverse Projects
                  </h2>

                  <p className="mt-2 leading-7 text-slate-300">
                    Elevator solutions designed for different building types,
                    spaces and operational requirements.
                  </p>
                </div>
              </div>

              <div className="my-6 h-px bg-white/10" />

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 text-primary-red">
                  <Images size={23} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Quality Execution
                  </h2>

                  <p className="mt-2 leading-7 text-slate-300">
                    A closer look at our work, installation approach and
                    commitment to dependable project delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT CATEGORIES / FILTER */}
      <section className="relative overflow-hidden bg-[#F7F8FA] py-20 lg:py-28">
        {/* Decorative Background */}
        <div className="absolute left-0 top-0 h-px w-40 bg-primary-red" />

        <div className="container-custom relative z-10">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-primary-red" />

              <span className="text-xs font-bold tracking-[0.3em] text-primary-red">
                PROJECT PORTFOLIO
              </span>

              <span className="h-px w-10 bg-primary-red" />
            </div>

            <h2 className="mt-6 text-4xl font-bold leading-tight text-primary-blue-dark md:text-5xl">
              Explore Our Work
              <br />

              <span className="text-slate-500">
                Across Different Spaces.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              Browse our completed and featured elevator projects across
              residential, commercial, healthcare and specialized building
              environments.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`border px-6 py-3 text-sm font-bold tracking-wide transition duration-300 ${
                    isActive
                      ? "border-primary-red bg-primary-red text-white shadow-lg shadow-primary-red/20"
                      : "border-slate-200 bg-white text-primary-blue-dark hover:border-primary-red hover:text-primary-red"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Active Category Indicator */}
          <div className="mt-10 flex items-center justify-center gap-3 text-sm text-slate-500">
            <span className="h-px w-8 bg-slate-300" />

            <span>
              Showing projects in{" "}
              <span className="font-semibold text-primary-blue-dark">
                {activeCategory}
              </span>
            </span>

            <span className="h-px w-8 bg-slate-300" />
          </div>
        </div>
      </section>

        {/* PROJECTS GRID */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="container-custom">
          {/* Section Intro */}
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-primary-red" />

                <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                  FEATURED PROJECTS
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-bold text-primary-blue-dark md:text-4xl">
                Built for Different Spaces.
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-slate-600 md:text-base">
              Explore selected elevator projects designed to meet different
              building requirements while supporting safe and dependable
              vertical mobility.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.title}
                className="group relative min-h-[420px] overflow-hidden bg-primary-blue-dark"
              >
                {/* Project Image */}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-blue-dark via-primary-blue-dark/40 to-transparent" />

                {/* Category Badge */}
                <div className="absolute left-6 top-6">
                  <span className="bg-primary-red px-4 py-2 text-xs font-bold tracking-[0.15em] text-white">
                    {project.category}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <div className="mb-3 h-px w-10 bg-primary-red transition-all duration-300 group-hover:w-16" />

                  <p className="text-sm font-medium text-slate-300">
                    {project.location}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="mt-12 border border-slate-200 bg-slate-50 py-16 text-center">
              <p className="text-lg font-medium text-primary-blue-dark">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="relative overflow-hidden bg-primary-blue-dark py-20 lg:py-28">
        {/* Decorative Elements */}
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/5" />

        <div className="absolute -bottom-20 -left-20 h-56 w-56 border border-white/5" />

        <div className="container-custom relative z-10">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            {/* Featured Image */}
            <div className="relative">
                {/* Red Accent Frame */}
                <div className="absolute -left-3 -top-3 h-28 w-28 border-l-2 border-t-2 border-primary-red" />

                <div className="relative min-h-[480px] overflow-hidden border border-white/10">
                <Image
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    fill
                    className="object-cover"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-blue-dark/70 via-transparent to-transparent" />

                {/* Image Label */}
                <div className="absolute bottom-0 left-0 bg-primary-red px-6 py-4">
                    <span className="text-xs font-bold tracking-[0.2em] text-white">
                    FEATURED INSTALLATION
                    </span>
                </div>
                </div>
            </div>

            {/* Featured Content */}
            <div>
                {/* Eyebrow */}
                <div className="flex items-center gap-4">
                <span className="h-px w-12 bg-primary-red" />

                <span className="text-xs font-bold tracking-[0.3em] text-primary-red">
                    FEATURED PROJECT
                </span>
                </div>

                {/* Category */}
                <p className="mt-7 text-sm font-semibold tracking-[0.12em] text-slate-400">
                {featuredProject.category.toUpperCase()}
                </p>

                {/* Title */}
                <h2 className="mt-3 text-4xl font-bold leading-tight text-white md:text-5xl">
                {featuredProject.title}
                </h2>

                {/* Description */}
                <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                {featuredProject.description}
                </p>

                {/* Highlights */}
                <div className="mt-9 space-y-4">
                {featuredProject.highlights.map((highlight) => (
                    <div
                    key={highlight}
                    className="flex items-start gap-4"
                    >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-primary-red text-white">
                        <CheckCircle2 size={17} />
                    </div>

                    <p className="pt-1 text-sm leading-6 text-slate-300 md:text-base">
                        {highlight}
                    </p>
                    </div>
                ))}
                </div>

                {/* CTA */}
                <div className="mt-10">
                <Link
                    href="/products"
                    className="inline-flex items-center gap-3 bg-primary-red px-7 py-4 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-red-700"
                >
                    VIEW OUR PRODUCTS

                    <ArrowUpRight size={18} />
                </Link>
                </div>
            </div>
            </div>
        </div>
      </section>

      {/* PROJECTS ENQUIRY CTA */}
        <section className="relative overflow-hidden bg-[#F7F8FA] py-20 lg:py-28">
        {/* Decorative Elements */}
        <div className="absolute left-0 top-0 h-px w-40 bg-primary-red" />

        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-primary-blue-dark/5" />

        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full border border-primary-blue-dark/5" />

        <div className="container-custom relative z-10">
            <div className="border border-slate-200 bg-white px-7 py-10 shadow-sm md:px-12 md:py-14 lg:px-16 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
                
                {/* Left Content */}
                <div>
                {/* Eyebrow */}
                <div className="flex items-center gap-3">
                    <span className="h-px w-12 bg-primary-red" />

                    <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                    START YOUR PROJECT
                    </span>
                </div>

                {/* Heading */}
                <h2 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-primary-blue-dark md:text-5xl">
                    Have a Project in Mind?
                    <br />

                    <span className="text-slate-500">
                    Let&apos;s Build It Together.
                    </span>
                </h2>

                {/* Description */}
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                    Tell us about your building and mobility requirements. Our team
                    can help you explore the right elevator solution for your
                    residential, commercial or specialized project.
                </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Link
                    href="/contact"
                    className="inline-flex min-w-[220px] items-center justify-center bg-primary-red px-8 py-4 text-sm font-bold tracking-[0.15em] text-white transition hover:bg-red-700"
                >
                    START AN ENQUIRY
                </Link>

                <Link
                    href="/products"
                    className="inline-flex min-w-[220px] items-center justify-center border border-primary-blue-dark/20 px-8 py-4 text-sm font-bold tracking-[0.15em] text-primary-blue-dark transition hover:border-primary-red hover:text-primary-red"
                >
                    EXPLORE PRODUCTS
                </Link>
                </div>

            </div>
            </div>
        </div>
        </section>
    </main>
  );
}