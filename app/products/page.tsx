import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Elevator Types & Lift Solutions in Navi Mumbai",
  description: "Explore passenger, home, goods, hospital, MRL and hydraulic elevator solutions from DEV ELEVATORS in Ulwe, Navi Mumbai.",
  alternates: { canonical: "/products" },
  openGraph: { title: "Elevator Types & Lift Solutions in Navi Mumbai", description: "Explore passenger, home, goods, hospital, MRL and hydraulic elevator solutions from DEV ELEVATORS in Ulwe, Navi Mumbai.", type: "website" },
};

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Layers3,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
} from "lucide-react";
import { featuredProducts } from "@/data/products";

const environments = [
  {
    number: "01",
    title: "Residential",
    description:
      "Lift options for apartments, villas and private homes, shaped around available space and everyday use.",
  },
  {
    number: "02",
    title: "Commercial",
    description:
      "Passenger movement solutions for offices, retail spaces and other commercial buildings.",
  },
  {
    number: "03",
    title: "Healthcare",
    description:
      "Lift solutions for hospitals and healthcare facilities, with space and access requirements considered.",
  },
  {
    number: "04",
    title: "Industrial",
    description:
      "Goods and material movement solutions for warehouses and industrial environments.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Safety-led selection",
    description:
      "Discuss the building, usage and operating requirements before choosing a suitable solution.",
  },
  {
    icon: SlidersHorizontal,
    title: "Application-focused",
    description:
      "Explore different lift categories for residential, commercial and specialised spaces.",
  },
  {
    icon: Wrench,
    title: "Lifecycle support",
    description:
      "Installation, renovation, AMC, maintenance and modernization services.",
  },
  {
    icon: Layers3,
    title: "Options for your space",
    description:
      "Compare available product types and discuss the requirements of your project.",
  },
];

export default function ProductsPage() {
  return (
    <main className="bg-white">
      <section className="relative isolate flex min-h-[390px] items-center overflow-hidden bg-[#07162F] sm:min-h-[470px]">
        <Image
          src="/images/products/products-hero.png"
          alt="Modern elevator interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#07162F]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07162F] via-[#07162F]/90 to-[#07162F]/35" />
        <div className="container-custom relative z-10 py-20 sm:py-24">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E6B93F]">
            Elevator Solutions
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            The Right Lift for{" "}
            <span className="text-[#E6B93F]">Your Space.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-200 sm:text-lg sm:leading-8">
            Explore elevator categories for residential, commercial, healthcare
            and industrial applications. Our team can help you discuss the
            requirements of your building.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:-translate-y-0.5 hover:bg-[#E6B93F]"
            >
              Discuss Your Project <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/35 px-6 text-sm font-bold text-white transition hover:border-[#E6B93F] hover:text-[#E6B93F]"
            >
              Request a Quote
            </Link>
          </div>
          <div className="mt-9 flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Link href="/" className="transition hover:text-[#E6B93F]">
              Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-[#E6B93F]">Products</span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#A9790A] via-[#F3D47B] to-[#A9790A]" />
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-[#D4A017]" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">
                Explore the range
              </p>
            </div>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1F44] sm:text-4xl lg:text-5xl">
              Elevator Options for{" "}
              <span className="text-[#9A6E08]">Different Needs.</span>
            </h2>
            <p className="mt-6 text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">
              Every project has its own requirements. Building height, available
              space, expected usage and the type of movement all help determine
              which elevator solution may be appropriate.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">
              Browse the categories below and contact DEV ELEVATORS to discuss
              the requirements of your site.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {environments.map((item) => (
              <article
                key={item.number}
                className="group border border-slate-200 bg-[#F8F9FB] p-6 transition hover:-translate-y-1 hover:border-[#D4A017]/70 hover:bg-white hover:shadow-[0_16px_34px_rgba(11,31,68,.08)] sm:p-7"
              >
                <span className="text-xs font-extrabold tracking-[0.18em] text-[#B88917]">
                  {item.number}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#0B1F44]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#647084]">
                  {item.description}
                </p>
                <div className="mt-6 h-1 w-9 bg-[#D4A017] transition-all group-hover:w-16" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">
              Our Product Categories
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F44] sm:text-4xl lg:text-5xl">
              Find a Solution That Fits.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">
              Explore the elevator types available in our product range. Product
              configuration and technical requirements can be discussed for
              each project.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {featuredProducts.map((product, index) => (
              <article
                key={product.slug}
                className="group flex h-full flex-col overflow-hidden border border-slate-200 bg-white shadow-[0_8px_24px_rgba(11,31,68,.04)] transition duration-300 hover:-translate-y-1 hover:border-[#D4A017]/60 hover:shadow-[0_18px_38px_rgba(11,31,68,.11)]"
              >
                <Link
                  href={product.href ?? "/contact"}
                  aria-label={`Explore ${product.title}`}
                  className="relative block h-56 overflow-hidden bg-slate-200 sm:h-64"
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07162F]/75 via-transparent to-[#07162F]/10" />
                  <span className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-sm bg-[#D4A017] text-xs font-extrabold text-[#0B1F44]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute bottom-5 left-5 text-xs font-bold uppercase tracking-[0.18em] text-white">
                    DEV ELEVATORS
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-extrabold text-[#0B1F44] transition group-hover:text-[#9A6E08] sm:text-2xl">
                    {product.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#647084]">
                    {product.shortDescription}
                  </p>
                  <Link
                    href={product.href ?? "/contact"}
                    className="mt-6 inline-flex min-h-11 items-center gap-2 border-t border-slate-200 pt-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[#9A6E08] transition hover:text-[#0B1F44]"
                  >
                    Explore Solution <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">
                The DEV ELEVATORS Approach
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1F44] sm:text-4xl">
                Considered Solutions.{" "}
                <span className="text-[#9A6E08]">Practical Support.</span>
              </h2>
            </div>
            <p className="text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">
              Choosing an elevator involves more than selecting a product
              category. We can discuss your site conditions, intended use and
              service needs to help you plan the next step.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#D4A017]/60 hover:shadow-[0_14px_30px_rgba(11,31,68,.07)] sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#0B1F44] text-[#E6B93F]">
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-6 text-lg font-extrabold text-[#0B1F44]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#647084]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0B1F44] py-14 sm:py-16">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-7 rounded-xl border border-white/10 bg-white/[0.04] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E6B93F]">
                Start a Conversation
              </p>
              <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                Not sure which elevator is right for your building?
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Share your requirements with our team and discuss the available
                options for your project.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-md bg-[#D4A017] px-6 text-sm font-extrabold text-[#0B1F44] transition hover:-translate-y-0.5 hover:bg-[#E6B93F]"
            >
              Request a Quote <CheckCircle2 size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
