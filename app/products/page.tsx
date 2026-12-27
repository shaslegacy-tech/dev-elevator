import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { featuredProducts } from "@/data/products";
import {
  BadgeCheck,
  CheckCircle2,
  Gauge,
  Headphones,
  Settings,
  ShieldCheck,
  Wrench,
} from "lucide-react";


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

        {/* =====================================================
                PHASE 2 — STEP 2.2
                PRODUCT CATEGORIES INTRODUCTION
            ===================================================== */}
            <section className="bg-white py-20 md:py-24 lg:py-28">
            <div className="container-custom">
                <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
                
                {/* LEFT CONTENT */}
                <div>
                    {/* Eyebrow */}
                    <div className="flex items-center gap-3">
                    <span className="h-px w-12 bg-primary-red" />

                    <p className="section-eyebrow text-primary-red">
                        ELEVATOR SOLUTIONS
                    </p>
                    </div>

                    {/* Heading */}
                    <h2 className="mt-6 text-4xl font-extrabold leading-tight text-primary-blue-dark md:text-5xl">
                    Solutions Designed for
                    <br />

                    <span className="text-slate-500">
                        Every Type of Building.
                    </span>
                    </h2>

                    {/* Description */}
                    <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                    Every building has different mobility requirements. DEV ELEVATORS
                    provides reliable elevator solutions designed to meet the needs of
                    residential, commercial, healthcare and industrial spaces.
                    </p>

                    <p className="mt-5 max-w-xl text-base leading-8 text-slate-500">
                    From everyday passenger movement to specialized hospital and
                    goods-handling requirements, our solutions focus on safety,
                    performance, comfort and long-term reliability.
                    </p>

                    {/* Stats */}
                    <div className="mt-10 grid max-w-lg grid-cols-2 gap-8 border-t border-slate-200 pt-8">
                    <div>
                        <span className="block text-4xl font-extrabold text-primary-blue-dark">
                        4+
                        </span>

                        <span className="mt-2 block text-sm font-medium text-slate-500">
                        Elevator Categories
                        </span>
                    </div>

                    <div>
                        <span className="block text-4xl font-extrabold text-primary-blue-dark">
                        250+
                        </span>

                        <span className="mt-2 block text-sm font-medium text-slate-500">
                        Maintenance Projects
                        </span>
                    </div>
                    </div>
                </div>

                {/* RIGHT — SOLUTION HIGHLIGHTS */}
                <div className="grid gap-5 sm:grid-cols-2">
                    
                    {/* Residential */}
                    <div className="border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary-red/30 hover:bg-white hover:shadow-lg">
                    <span className="text-xs font-bold tracking-[0.18em] text-primary-red">
                        01
                    </span>

                    <h3 className="mt-5 text-xl font-bold text-primary-blue-dark">
                        Residential
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                        Comfortable and reliable mobility solutions for apartments,
                        villas and modern homes.
                    </p>
                    </div>

                    {/* Commercial */}
                    <div className="border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary-red/30 hover:bg-white hover:shadow-lg">
                    <span className="text-xs font-bold tracking-[0.18em] text-primary-red">
                        02
                    </span>

                    <h3 className="mt-5 text-xl font-bold text-primary-blue-dark">
                        Commercial
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                        Efficient vertical transportation designed for offices, malls
                        and high-traffic commercial buildings.
                    </p>
                    </div>

                    {/* Healthcare */}
                    <div className="border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary-red/30 hover:bg-white hover:shadow-lg">
                    <span className="text-xs font-bold tracking-[0.18em] text-primary-red">
                        03
                    </span>

                    <h3 className="mt-5 text-xl font-bold text-primary-blue-dark">
                        Healthcare
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                        Safe and dependable solutions designed for hospitals, clinics
                        and healthcare facilities.
                    </p>
                    </div>

                    {/* Industrial */}
                    <div className="border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary-red/30 hover:bg-white hover:shadow-lg">
                    <span className="text-xs font-bold tracking-[0.18em] text-primary-red">
                        04
                    </span>

                    <h3 className="mt-5 text-xl font-bold text-primary-blue-dark">
                        Industrial
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                        Robust elevator solutions built to support goods movement and
                        demanding industrial requirements.
                    </p>
                    </div>

                </div>
                </div>
            </div>
            </section>
            {/* PRODUCT RANGE */}
            <section className="bg-slate-50  py-24 lg:py-32">
            <div className="container-custom">
                {/* Section Header */}
                <div className="max-w-3xl">
                <div className="flex items-center gap-3">
                    <span className="h-px w-12 bg-primary-red" />

                    <p className="section-eyebrow text-primary-red">
                    OUR PRODUCTS
                    </p>
                </div>

                <h2 className="mt-6 text-4xl font-extrabold leading-tight text-primary-blue-dark md:text-5xl lg:text-6xl">
                    Elevators Designed for
                    <br />

                    <span className="text-slate-500">
                    Every Requirement.
                    </span>
                </h2>

                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                    Explore our range of reliable elevator solutions designed to meet
                    different building requirements, usage demands and mobility needs.
                </p>
                </div>

                {/* Product Grid */}
                <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredProducts.map((product, index) => {
                    const productNumber = String(index + 1).padStart(2, "0");

                    const content = (
                    <>
                        {/* Product Image */}
                        <div className="relative h-72 overflow-hidden">
                        <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-cover transition duration-500 group-hover:scale-105"
                        />

                        {/* Dark Image Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-blue-dark/80 via-primary-blue-dark/20 to-transparent" />

                        {/* Product Number */}
                        <div className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center bg-primary-red text-sm font-bold text-white">
                            {productNumber}
                        </div>
                        </div>

                        {/* Product Content */}
                        <div className="flex flex-1 flex-col p-7">
                        <h3 className="text-2xl font-bold text-primary-blue-dark transition group-hover:text-primary-red">
                            {product.title}
                        </h3>

                        <p className="mt-4 leading-7 text-slate-600">
                            {product.shortDescription}
                        </p>

                        <div className="mt-6 flex items-center gap-2 text-sm font-bold tracking-wide text-primary-red">
                            VIEW DETAILS

                            <span className="transition-transform duration-300 group-hover:translate-x-2">
                            →
                            </span>
                        </div>
                        </div>
                    </>
                    );

                    return product.href ? (
                    <Link
                        key={product.slug}
                        href={product.href}
                        className="group flex overflow-hidden border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        {content}
                    </Link>
                    ) : (
                    <div
                        key={product.slug}
                        className="group flex cursor-default overflow-hidden border border-slate-200 bg-white"
                    >
                        {content}
                    </div>
                    );
                })}
                </div>
            </div>
            </section>
            {/* PRODUCT FEATURES */}
            <section className="bg-white py-24 lg:py-32">
            <div className="container-custom">
                {/* Section Heading */}
                <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                <div>
                    <div className="flex items-center gap-3">
                    <span className="h-px w-12 bg-primary-red" />

                    <p className="section-eyebrow text-primary-red">
                        BUILT FOR PERFORMANCE
                    </p>
                    </div>

                    <h2 className="mt-6 text-4xl font-extrabold leading-tight text-primary-blue-dark md:text-5xl lg:text-6xl">
                    Reliable Engineering.
                    <br />

                    <span className="text-slate-500">
                        Better Vertical Mobility.
                    </span>
                    </h2>
                </div>

                <div className="lg:pb-2">
                    <p className="max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                    Every DEV ELEVATORS solution is designed with a focus on safety,
                    performance, comfort and long-term reliability. We combine dependable
                    engineering with practical solutions for modern buildings.
                    </p>
                </div>
                </div>

                {/* Feature Grid */}
                <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Feature 01 */}
                <div className="group border border-slate-200 bg-slate-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:bg-white hover:shadow-xl">
                    <div className="flex h-14 w-14 items-center justify-center bg-primary-red text-white">
                    <ShieldCheck size={27} />
                    </div>

                    <span className="mt-8 block text-xs font-bold tracking-[0.2em] text-primary-red">
                    01
                    </span>

                    <h3 className="mt-3 text-xl font-bold text-primary-blue-dark">
                    Safety Focused
                    </h3>

                    <p className="mt-4 leading-7 text-slate-600">
                    Designed with dependable systems and safety-focused practices for
                    reliable everyday operation.
                    </p>
                </div>

                {/* Feature 02 */}
                <div className="group border border-slate-200 bg-slate-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:bg-white hover:shadow-xl">
                    <div className="flex h-14 w-14 items-center justify-center bg-primary-blue-dark text-white">
                    <Gauge size={27} />
                    </div>

                    <span className="mt-8 block text-xs font-bold tracking-[0.2em] text-primary-red">
                    02
                    </span>

                    <h3 className="mt-3 text-xl font-bold text-primary-blue-dark">
                    Smooth Performance
                    </h3>

                    <p className="mt-4 leading-7 text-slate-600">
                    Efficient vertical mobility solutions built to deliver smooth,
                    comfortable and consistent performance.
                    </p>
                </div>

                {/* Feature 03 */}
                <div className="group border border-slate-200 bg-slate-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:bg-white hover:shadow-xl">
                    <div className="flex h-14 w-14 items-center justify-center bg-primary-blue-dark text-white">
                    <Settings size={27} />
                    </div>

                    <span className="mt-8 block text-xs font-bold tracking-[0.2em] text-primary-red">
                    03
                    </span>

                    <h3 className="mt-3 text-xl font-bold text-primary-blue-dark">
                    Smart Solutions
                    </h3>

                    <p className="mt-4 leading-7 text-slate-600">
                    Elevator systems selected and designed around the specific needs of
                    your building and usage requirements.
                    </p>
                </div>

                {/* Feature 04 */}
                <div className="group border border-slate-200 bg-slate-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red hover:bg-white hover:shadow-xl">
                    <div className="flex h-14 w-14 items-center justify-center bg-primary-blue-dark text-white">
                    <Wrench size={27} />
                    </div>

                    <span className="mt-8 block text-xs font-bold tracking-[0.2em] text-primary-red">
                    04
                    </span>

                    <h3 className="mt-3 text-xl font-bold text-primary-blue-dark">
                    Long-Term Support
                    </h3>

                    <p className="mt-4 leading-7 text-slate-600">
                    Professional maintenance and dependable support to help keep your
                    elevator operating efficiently.
                    </p>
                </div>
                </div>
            </div>
            </section>
            {/* =====================================================
                    PHASE 2 — STEP 2.4
                    WHY CHOOSE OUR ELEVATORS
                ===================================================== */}
                <section className="relative overflow-hidden bg-primary-blue-dark py-24 lg:py-32">
                {/* Decorative background elements */}
                <div className="absolute -right-20 top-0 h-80 w-80 rounded-full border border-white/5" />
                <div className="absolute -right-5 top-10 h-52 w-52 rounded-full border border-white/5" />
                <div className="absolute bottom-0 left-0 h-1 w-40 bg-primary-red" />

                <div className="container-custom relative z-10">
                    <div className="grid items-center gap-16 lg:grid-cols-[1fr_0.95fr] lg:gap-24">

                    {/* LEFT CONTENT */}
                    <div>
                        {/* Eyebrow */}
                        <div className="flex items-center gap-3">
                        <span className="h-px w-12 bg-primary-red" />

                        <p className="section-eyebrow text-primary-red">
                            WHY DEV ELEVATOR
                        </p>
                        </div>

                        {/* Heading */}
                        <h2 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
                        More Than an Elevator.
                        <br />

                        <span className="text-slate-300">
                            A Long-Term Solution.
                        </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                        Choosing the right elevator solution is about more than moving
                        between floors. It is about safety, reliability, comfort and
                        dependable performance for years to come.
                        </p>

                        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">
                        DEV ELEVATORS combines quality products, technical expertise and
                        responsive support to deliver vertical mobility solutions tailored
                        to your building&apos;s requirements.
                        </p>

                        {/* Trust Points */}
                        <div className="mt-10 space-y-5">
                        <div className="flex items-start gap-4">
                            <CheckCircle2
                            size={22}
                            className="mt-0.5 shrink-0 text-primary-red"
                            />

                            <div>
                            <h3 className="font-bold text-white">
                                Solutions Built Around Your Needs
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-slate-400">
                                The right solution based on your building type, usage and
                                mobility requirements.
                            </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <CheckCircle2
                            size={22}
                            className="mt-0.5 shrink-0 text-primary-red"
                            />

                            <div>
                            <h3 className="font-bold text-white">
                                Quality You Can Rely On
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-slate-400">
                                Reliable products and professional workmanship focused on
                                long-term performance.
                            </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <CheckCircle2
                            size={22}
                            className="mt-0.5 shrink-0 text-primary-red"
                            />

                            <div>
                            <h3 className="font-bold text-white">
                                Support Beyond Installation
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-slate-400">
                                Dependable service and maintenance support throughout the
                                lifecycle of your elevator.
                            </p>
                            </div>
                        </div>
                        </div>
                    </div>

                    {/* RIGHT TRUST PANEL */}
                    <div className="relative">
                        <div className="border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm md:p-10 lg:p-12">
                        
                        {/* Top icon */}
                        <div className="flex h-16 w-16 items-center justify-center bg-primary-red text-white">
                            <BadgeCheck size={30} strokeWidth={1.8} />
                        </div>

                        <p className="mt-8 text-xs font-bold tracking-[0.22em] text-primary-red">
                            TRUSTED PERFORMANCE
                        </p>

                        <h3 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl">
                            Designed for
                            <br />
                            Everyday Reliability.
                        </h3>

                        <p className="mt-6 leading-8 text-slate-300">
                            From product selection to installation and ongoing support,
                            our focus remains on delivering dependable mobility solutions.
                        </p>

                        {/* Divider */}
                        <div className="my-9 h-px bg-white/10" />

                        {/* Statistics */}
                        <div className="grid grid-cols-2 gap-8">
                            <div>
                            <div className="text-4xl font-extrabold text-white">
                                10+
                            </div>

                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Years of Industry Experience
                            </p>
                            </div>

                            <div>
                            <div className="text-4xl font-extrabold text-white">
                                250+
                            </div>

                            <p className="mt-2 text-sm leading-6 text-slate-400">
                                Maintenance Projects
                            </p>
                            </div>
                        </div>

                        {/* Bottom support */}
                        <div className="mt-9 flex items-center gap-4 border-t border-white/10 pt-7">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white/10 text-primary-red">
                            <Headphones size={21} />
                            </div>

                            <div>
                            <p className="text-sm font-bold text-white">
                                Professional Support
                            </p>

                            <p className="mt-1 text-sm text-slate-400">
                                Assistance when you need it.
                            </p>
                            </div>
                        </div>
                        </div>

                        {/* Decorative accent */}
                        <div className="absolute -bottom-4 -left-4 hidden h-20 w-20 bg-primary-red lg:block" />
                    </div>
                    </div>
                </div>
                </section>

                {/* STEP 2.5 — PRODUCT ENQUIRY CTA */}
                <section className="relative overflow-hidden bg-slate-100 py-20 md:py-24">
                {/* Decorative Background Element */}
                <div className="absolute right-0 top-0 h-40 w-40 bg-primary-red/5 md:h-56 md:w-56" />

                <div className="container-custom relative z-10">
                    <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
                    
                    {/* Left Content */}
                    <div className="max-w-2xl">
                        {/* Eyebrow */}
                        <div className="flex items-center gap-3">
                        <span className="h-px w-12 bg-primary-red" />

                        <p className="section-eyebrow text-primary-red">
                            FIND THE RIGHT SOLUTION
                        </p>
                        </div>

                        {/* Heading */}
                        <h2 className="mt-6 text-4xl font-extrabold leading-tight text-primary-blue-dark md:text-5xl">
                        Not Sure Which Elevator
                        <br />

                        <span className="text-slate-500">
                            Is Right for You?
                        </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                        Every building has different mobility requirements. Our team can help
                        you choose the right elevator solution based on your space, usage,
                        capacity and performance needs.
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
                        <Link
                        href="/contact"
                        className="inline-flex min-h-14 items-center justify-center bg-primary-red px-8 text-sm font-bold uppercase tracking-wider text-[#0B1F44] transition hover:bg-[#B8860B]"
                        >
                        Get a Quote
                        </Link>

                        <Link
                        href="/contact"
                        className="inline-flex min-h-14 items-center justify-center border border-primary-blue-dark px-8 text-sm font-bold uppercase tracking-wider text-primary-blue-dark transition hover:bg-primary-blue-dark hover:text-white"
                        >
                        Contact Us
                        </Link>
                    </div>
                    </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-32 bg-primary-red" />
                </section>
    </main>
  );
}