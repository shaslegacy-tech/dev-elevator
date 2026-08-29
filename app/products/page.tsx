import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ProductsPage() {
  return (
    <main>
      {/* =====================================================
          PHASE 2 — STEP 2.1
          PRODUCTS PAGE HERO / BANNER
      ===================================================== */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden">
        {/* Background Image */}
        <Image
          src="/images/products/products-hero.png"
          alt="Modern elevator solutions"
          fill
          priority
          className="object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-primary-blue-dark/85" />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-blue-dark via-primary-blue-dark/80 to-transparent" />

        {/* Content */}
        <div className="container-custom relative z-10 py-24">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-primary-red" />

            <p className="section-eyebrow text-primary-red">
              OUR PRODUCTS
            </p>
          </div>

          {/* Heading */}
          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
            Reliable Solutions for
            <br />

            <span className="text-slate-300">
              Every Vertical Journey.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            Explore our range of modern elevator solutions designed for
            residential, commercial, healthcare and industrial environments.
          </p>

          {/* Categories */}
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-white/90">
            <span>Passenger Elevators</span>
            <span className="text-primary-red">•</span>

            <span>Home Elevators</span>
            <span className="text-primary-red">•</span>

            <span>Hospital Elevators</span>
            <span className="text-primary-red">•</span>

            <span>Goods Elevators</span>
          </div>

          {/* Breadcrumb */}
          <div className="mt-10 flex items-center gap-2 text-sm">
            <Link
              href="/"
              className="font-medium text-white transition hover:text-primary-red"
            >
              Home
            </Link>

            <ChevronRight
              size={16}
              className="text-slate-400"
            />

            <span className="text-primary-red">
              Products
            </span>
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 h-1 w-32 bg-primary-red" />
      </section>
    </main>
  );
}