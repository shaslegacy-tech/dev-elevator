import Image from "next/image";
import Link from "next/link";
import { 
    Award,
    CheckCircle2, 
    ChevronRight, 
    Eye,
    Headphones,
    ShieldCheck,
    Target, 
    Users
} from "lucide-react";

export default function AboutPage() {
  return (
    <main>
      {/* =====================================================
          PHASE 2 — STEP 1.1
          ABOUT PAGE HERO / BANNER
      ===================================================== */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden">
        {/* Background Image */}
        <Image
          src="/images/about/about-hero.png"
          alt="Modern elevator architecture"
          fill
          priority
          className="object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-primary-blue-dark/85" />

        {/* Additional Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-blue-dark via-primary-blue-dark/80 to-transparent" />

        {/* Content */}
        <div className="container-custom relative z-10 py-24">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-primary-red" />

            <p className="section-eyebrow text-primary-red">
              ABOUT DEV ELEVATORS
            </p>
          </div>

          {/* Heading */}
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
            Elevating Every Journey.
            <br />

            <span className="text-slate-300">
              Building Trust Along the Way.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            DEV ELEVATORSS delivers reliable, safe and modern vertical mobility
            solutions designed for residential, commercial, healthcare and
            industrial spaces.
          </p>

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
              About Us
            </span>
          </div>
        </div>

        {/* Decorative Bottom Accent */}
        <div className="absolute bottom-0 left-0 h-1 w-32 bg-primary-red" />
      </section>

      {/* =====================================================
          PHASE 2 — STEP 1.2
          COMPANY INTRODUCTION
      ===================================================== */}
      <section className="bg-white py-16 md:py-20 lg:py-24">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* LEFT — COMPANY IMAGE */}
            <div className="relative">
              <div className="relative min-h-[420px] overflow-hidden md:min-h-[520px]">
                <Image
                  src="/images/about/about-company.png"
                  alt="DEV ELEVATORSS professional elevator solutions"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-6 -right-3 hidden bg-primary-red px-7 py-6 text-white shadow-xl md:block lg:-right-6">
                <div className="text-3xl font-extrabold">
                  Lift
                </div>

                <div className="mt-1 text-xs font-semibold tracking-wide text-white/90">
                  LIFT SOLUTIONS
                </div>
              </div>
            </div>

            {/* RIGHT — COMPANY CONTENT */}
            <div>
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-primary-red" />

                <p className="text-xs font-bold tracking-[0.22em] text-primary-red">
                  WHO WE ARE
                </p>
              </div>

              {/* Heading */}
              <h2 className="mt-5 text-3xl font-bold leading-tight text-primary-blue md:text-4xl lg:text-5xl">
                Reliable Vertical Mobility.
                <br />
                <span className="text-slate-500">
                  Built Around Your Needs.
                </span>
              </h2>

              {/* Description */}
              <p className="mt-6 text-base leading-8 text-slate-600">
                DEV ELEVATORSS delivers reliable and modern elevator solutions
                designed to meet the needs of residential, commercial,
                healthcare and industrial buildings.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-600">
                From new installations and modernization to maintenance and
                ongoing support, we focus on safety, quality and dependable
                performance at every stage of your journey.
              </p>

              {/* Highlights */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-primary-red"
                  />

                  <span className="text-sm leading-6 text-slate-700">
                    Reliable and high-quality solutions
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-primary-red"
                  />

                  <span className="text-sm leading-6 text-slate-700">
                    Experienced technical professionals
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-primary-red"
                  />

                  <span className="text-sm leading-6 text-slate-700">
                    Safety-focused installation practices
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-primary-red"
                  />

                  <span className="text-sm leading-6 text-slate-700">
                    Dedicated maintenance and support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* =====================================================
            PHASE 2 — STEP 1.3
            OUR STORY / EXPERIENCE
        ===================================================== */}
        <section className="bg-[#f6f8fb] py-16 md:py-20 lg:py-24">
        <div className="container-custom">
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">

            {/* LEFT — OUR STORY */}
            <div>
                {/* Eyebrow */}
                <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-primary-red" />

                <p className="section-eyebrow text-primary-red">
                    OUR JOURNEY
                </p>
                </div>

                {/* Heading */}
                <h2 className="mt-5 text-3xl font-bold leading-tight text-primary-blue md:text-4xl lg:text-5xl">
                Building Trust Through
                <br />
                <span className="text-slate-500">
                    Experience & Expertise.
                </span>
                </h2>

                {/* Content */}
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
                Over the years, DEV ELEVATORSS has grown with a clear focus on
                delivering dependable vertical mobility solutions that meet the
                evolving needs of modern buildings.
                </p>

                <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                Our journey is built on technical expertise, professional service
                and long-term relationships with our clients. From installation to
                maintenance, we work with the same commitment to quality, safety
                and reliability.
                </p>

                {/* Stats */}
                <div className="mt-10 grid max-w-xl grid-cols-2 gap-8 border-t border-slate-200 pt-8">
                <div>
                    <div className="text-4xl font-extrabold text-primary-blue">
                    Lift
                    </div>

                    <p className="mt-2 text-sm font-medium text-slate-500">
                    Lift Categories
                    </p>
                </div>

                <div>
                    <div className="text-4xl font-extrabold text-primary-blue">
                    Service
                    </div>

                    <p className="mt-2 text-sm font-medium text-slate-500">
                    Service Capabilities
                    </p>
                </div>
                </div>
            </div>

            {/* RIGHT — EXPERIENCE PANEL */}
            <div className="relative">
                <div className="bg-primary-blue p-8 md:p-10 lg:p-12">

                <p className="text-xs font-bold tracking-[0.22em] text-primary-red">
                    SOLUTIONS THAT MATTER
                </p>

                <div className="mt-8">
                    <span className="block text-7xl font-extrabold leading-none text-white md:text-8xl">
                    Lift
                    </span>

                    <p className="mt-4 text-lg font-semibold text-white">
                    Installation & Maintenance
                    </p>

                    <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
                    Delivering reliable elevator solutions with a strong commitment
                    to safety, quality workmanship and dependable service.
                    </p>
                </div>

                {/* Bottom accent */}
                <div className="mt-10 h-px w-full bg-white/15" />

                <div className="mt-8 grid grid-cols-2 gap-6">
                    <div>
                    <span className="block text-2xl font-bold text-white">
                        Multiple
                    </span>

                    <span className="mt-1 block text-xs uppercase tracking-wide text-slate-400">
                        Happy Clients
                    </span>
                    </div>

                    <div>
                    <span className="block text-2xl font-bold text-white">
                        2Service
                    </span>

                    <span className="mt-1 block text-xs uppercase tracking-wide text-slate-400">
                        Maintenance Projects
                    </span>
                    </div>
                </div>
                </div>

                {/* Decorative red accent */}
                <div className="absolute -bottom-4 -right-4 hidden h-20 w-20 bg-primary-red lg:block" />
            </div>

            </div>
        </div>
        </section>

        {/* STEP 1.4 — MISSION & VISION */}
        <section className="bg-slate-100 py-20 md:py-28">
        <div className="container-custom">
            {/* Section Heading */}
            <div className="mx-auto mb-14 max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-primary-red" />

                <p className="section-eyebrow text-primary-red">
                WHAT DRIVES US
                </p>

                <span className="h-px w-10 bg-primary-red" />
            </div>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-primary-blue-dark md:text-4xl lg:text-5xl">
                Guided by Purpose.
                <br />

                <span className="text-slate-500">
                Focused on the Future.
                </span>
            </h2>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid gap-8 lg:grid-cols-2">
            {/* Mission */}
            <div className="group relative overflow-hidden bg-primary-blue-dark p-8 md:p-12">
                {/* Decorative Element */}
                <div className="absolute right-0 top-0 h-32 w-32 bg-white/5" />

                {/* Icon */}
                <div className="relative flex h-16 w-16 items-center justify-center bg-primary-red text-white">
                <Target size={30} strokeWidth={1.8} />
                </div>

                <p className="relative mt-8 text-xs font-bold tracking-[0.22em] text-primary-red">
                OUR MISSION
                </p>

                <h3 className="relative mt-4 text-3xl font-bold text-white md:text-4xl">
                Delivering Mobility
                <br />
                You Can Depend On.
                </h3>

                <p className="relative mt-6 max-w-xl text-base leading-8 text-slate-300">
                Our mission is to provide safe, reliable and high-quality elevator
                solutions that make vertical mobility simple and dependable for every
                type of building.
                </p>

                <p className="relative mt-4 max-w-xl text-base leading-8 text-slate-400">
                Through professional service, technical expertise and a strong
                commitment to quality, we aim to build long-term trust with every
                client we serve.
                </p>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-24 bg-primary-red transition-all duration-300 group-hover:w-40" />
            </div>

            {/* Vision */}
            <div className="group relative overflow-hidden bg-white p-8 shadow-sm md:p-12">
                {/* Decorative Element */}
                <div className="absolute right-0 top-0 h-32 w-32 bg-primary-red/5" />

                {/* Icon */}
                <div className="relative flex h-16 w-16 items-center justify-center bg-primary-red text-white">
                <Eye size={30} strokeWidth={1.8} />
                </div>

                <p className="relative mt-8 text-xs font-bold tracking-[0.22em] text-primary-red">
                OUR VISION
                </p>

                <h3 className="relative mt-4 text-3xl font-bold text-primary-blue-dark md:text-4xl">
                Moving Towards a
                <br />
                Smarter Future.
                </h3>

                <p className="relative mt-6 max-w-xl text-base leading-8 text-slate-600">
                We envision DEV ELEVATORSS as a trusted name in modern vertical mobility,
                recognized for dependable solutions, innovation and exceptional
                customer service.
                </p>

                <p className="relative mt-4 max-w-xl text-base leading-8 text-slate-500">
                As buildings and cities continue to evolve, we aim to grow with them
                by delivering efficient, safe and future-ready elevator solutions.
                </p>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-24 bg-primary-red transition-all duration-300 group-hover:w-40" />
            </div>
            </div>
        </div>
        </section>

        {/* STEP 1.5 — WHY CHOOSE DEV ELEVATORS */}
        <section className="bg-white py-20 md:py-28">
        <div className="container-custom">
            <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            
            {/* Left Content */}
            <div>
                {/* Eyebrow */}
                <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-primary-red" />

                <p className="section-eyebrow text-primary-red">
                    WHY CHOOSE US
                </p>
                </div>

                {/* Heading */}
                <h2 className="mt-6 text-4xl font-extrabold leading-tight text-primary-blue-dark md:text-5xl">
                Built on Trust.
                <br />

                <span className="text-slate-500">
                    Driven by Quality.
                </span>
                </h2>

                {/* Description */}
                <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                Choosing the right elevator partner means choosing long-term safety,
                reliability and peace of mind. At DEV ELEVATORSS, we combine technical
                expertise with dependable service to deliver solutions you can trust.
                </p>

                <p className="mt-5 max-w-xl text-base leading-8 text-slate-500">
                From installation to ongoing maintenance, our team focuses on quality
                workmanship, responsive support and solutions designed around your
                building&apos;s requirements.
                </p>

                {/* Bottom Accent */}
                <div className="mt-9 h-1 w-20 bg-primary-red" />
            </div>

            {/* Right Feature Cards */}
            <div className="grid gap-5 sm:grid-cols-2">
                
                {/* Safety */}
                <div className="group border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary-red/30 hover:bg-white hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center bg-primary-blue-dark text-white transition group-hover:bg-primary-red">
                    <ShieldCheck size={27} strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-primary-blue-dark">
                    Safety First
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                    Safety-focused practices and dependable systems designed with
                    passengers and buildings in mind.
                </p>
                </div>

                {/* Quality */}
                <div className="group border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary-red/30 hover:bg-white hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center bg-primary-blue-dark text-white transition group-hover:bg-primary-red">
                    <Award size={27} strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-primary-blue-dark">
                    Quality Solutions
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                    Reliable elevator solutions supported by quality workmanship and
                    professional standards.
                </p>
                </div>

                {/* Experience */}
                <div className="group border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary-red/30 hover:bg-white hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center bg-primary-blue-dark text-white transition group-hover:bg-primary-red">
                    <Users size={27} strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-primary-blue-dark">
                    Expert Team
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                    Experienced professionals with the technical knowledge to handle
                    diverse elevator requirements.
                </p>
                </div>

                {/* Support */}
                <div className="group border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary-red/30 hover:bg-white hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center bg-primary-blue-dark text-white transition group-hover:bg-primary-red">
                    <Headphones size={27} strokeWidth={1.8} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-primary-blue-dark">
                    Reliable Support
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                    Responsive service and ongoing maintenance support whenever your
                    building needs us.
                </p>
                </div>

            </div>
            </div>
        </div>
        </section>

        {/* STEP 1.6 — CTA SECTION */}
        <section className="relative overflow-hidden bg-primary-blue-dark">
        {/* Decorative Background */}
        <div className="absolute right-0 top-0 h-40 w-40 bg-white/[0.03]" />
        <div className="absolute bottom-0 left-0 h-2 w-32 bg-primary-red" />

        <div className="container-custom relative z-10 py-20 md:py-24 lg:py-28">
            <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            {/* Content */}
            <div className="max-w-3xl">
                {/* Eyebrow */}
                <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-primary-red" />

                <p className="section-eyebrow text-primary-red">
                    LET&apos;S GET STARTED
                </p>
                </div>

                {/* Heading */}
                <h2 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                Ready to Elevate
                <br />

                <span className="text-slate-300">
                    Your Building?
                </span>
                </h2>

                {/* Description */}
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                Let&apos;s discuss your elevator requirements and help you find
                a reliable, safe and efficient solution designed for your building.
                </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
                <Link
                href="/contact"
                className="inline-flex min-h-14 items-center justify-center rounded-md bg-primary-red px-7 text-sm font-bold tracking-wide text-white transition hover:bg-primary-red-dark"
                >
                GET A QUOTE
                </Link>

                <Link
                href="/contact"
                className="inline-flex min-h-14 items-center justify-center rounded-md border border-white/25 px-7 text-sm font-bold tracking-wide text-white transition hover:border-primary-red hover:bg-white/5"
                >
                CONTACT US
                </Link>
            </div>
            </div>
        </div>
        </section>
    </main>
  );
}