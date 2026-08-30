import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ShieldCheck,
  Wrench,
  Settings,
  Zap,
} from "lucide-react";

export default function MaintenancePage() {
    const maintenanceServices = [
  {
    title: "Routine Maintenance",
    description:
      "Scheduled servicing and regular inspections designed to support smooth and dependable elevator operation.",
    icon: Wrench,
  },
  {
    title: "Safety Inspections",
    description:
      "Professional checks focused on helping maintain safe operation and identifying potential service requirements.",
    icon: ShieldCheck,
  },
  {
    title: "Preventive Maintenance",
    description:
      "Planned maintenance designed to help identify potential issues before they affect elevator performance.",
    icon: Settings,
  },
  {
    title: "Breakdown Support",
    description:
      "Responsive technical support for unexpected issues to help restore reliable elevator operation.",
    icon: Zap,
  },
  {
    title: "Component Support",
    description:
      "Inspection and support for essential elevator components to help maintain dependable system performance.",
    icon: ClipboardCheck,
  },
  {
    title: "Performance Monitoring",
    description:
      "Ongoing attention to elevator performance and service requirements for long-term operational reliability.",
    icon: Activity,
  },
];
const amcPlans = [
  {
    name: "Basic AMC",
    description:
      "Essential maintenance support designed for regular elevator servicing and routine operational checks.",
    features: [
      "Scheduled maintenance visits",
      "Routine elevator inspections",
      "Basic performance checks",
      "Standard service support",
    ],
  },
  {
    name: "Standard AMC",
    description:
      "A balanced maintenance plan with preventive servicing and enhanced support for dependable performance.",
    features: [
      "Everything in Basic AMC",
      "Preventive maintenance checks",
      "Priority service support",
      "Detailed performance inspection",
      "Planned maintenance scheduling",
    ],
    recommended: true,
  },
  {
    name: "Comprehensive AMC",
    description:
      "Complete maintenance support designed for businesses and buildings requiring broader service coverage.",
    features: [
      "Comprehensive maintenance coverage",
      "Advanced preventive servicing",
      "Priority breakdown support",
      "Enhanced system monitoring",
      "Dedicated maintenance assistance",
    ],
  },
];
const maintenanceBenefits = [
  {
    title: "Experienced Service Team",
    description:
      "Professional technicians focused on reliable inspection, servicing and maintenance support.",
  },
  {
    title: "Preventive Service Approach",
    description:
      "Regular checks designed to help identify potential issues before they affect performance.",
  },
  {
    title: "Reliable Technical Support",
    description:
      "Responsive maintenance assistance focused on supporting safe and dependable elevator operation.",
  },
  {
    title: "Long-Term Performance Focus",
    description:
      "Planned servicing and ongoing attention designed to support long-term equipment reliability.",
  },
];
  return (
    <main>
      {/* PAGE HERO */}
      <section className="relative min-h-[500px] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/images/maintenance/maintenance-hero.png"
          alt="Elevator maintenance and service"
          fill
          priority
          className="object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-primary-blue-dark/85" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-blue-dark via-primary-blue-dark/85 to-primary-blue-dark/40" />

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
              Maintenance & AMC
            </span>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:items-end">
            {/* Left Content */}
            <div>
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-primary-red" />

                <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                  RELIABLE SERVICE. CONTINUOUS PERFORMANCE.
                </span>
              </div>

              {/* Heading */}
              <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
                Keeping Your Elevators
                <br />

                <span className="text-slate-300">
                  Moving Safely. Every Day.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                Professional elevator maintenance and AMC services designed
                to support safe operation, reliable performance and
                long-term equipment life.
              </p>
            </div>

            {/* Trust Card */}
            <div className="border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary-red text-white">
                  <ShieldCheck size={24} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Reliable AMC Support
                  </h2>

                  <p className="mt-2 leading-7 text-slate-300">
                    Planned maintenance support designed to help keep your
                    elevator systems safe and dependable.
                  </p>
                </div>
              </div>

              <div className="my-6 h-px bg-white/10" />

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 text-primary-red">
                  <Wrench size={23} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Expert Service
                  </h2>

                  <p className="mt-2 leading-7 text-slate-300">
                    Professional support focused on inspection, servicing
                    and consistent elevator performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAINTENANCE SERVICES OVERVIEW */}
    <section className="bg-[#F7F8FA] py-20 lg:py-28">
    <div className="container-custom">
        
        {/* Section Heading */}
        <div className="max-w-3xl">
        <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-primary-red" />

            <span className="text-xs font-bold tracking-[0.3em] text-primary-red">
            MAINTENANCE SERVICES
            </span>
        </div>

        <h2 className="mt-6 text-4xl font-bold leading-tight text-primary-blue-dark md:text-5xl">
            Reliable Care for
            <br />
            Every Stage of Operation.
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            Our maintenance services are designed to support safe operation,
            dependable performance and long-term reliability across your
            elevator system.
        </p>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {maintenanceServices.map((service) => {
            const Icon = service.icon;

            return (
            <div
                key={service.title}
                className="group border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-primary-red/40 hover:shadow-xl"
            >
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center bg-primary-blue-dark text-white transition group-hover:bg-primary-red">
                <Icon size={26} strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3 className="mt-7 text-xl font-bold text-primary-blue-dark">
                {service.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm leading-7 text-slate-600">
                {service.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-7 h-px w-10 bg-primary-red transition-all duration-300 group-hover:w-16" />
            </div>
            );
        })}
        </div>
    </div>
    </section>

    {/* AMC PLANS / SERVICE BENEFITS */}
    <section className="bg-white py-20 lg:py-28">
    <div className="container-custom">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
        <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-primary-red" />

            <span className="text-xs font-bold tracking-[0.3em] text-primary-red">
            AMC PLANS
            </span>

            <span className="h-px w-12 bg-primary-red" />
        </div>

        <h2 className="mt-6 text-4xl font-bold leading-tight text-primary-blue-dark md:text-5xl">
            Flexible Maintenance Plans
            <br />
            for Reliable Performance.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            Choose a maintenance plan designed to support your elevator system
            with regular inspections, preventive servicing and dependable
            technical support.
        </p>
        </div>

        {/* AMC Plans */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
        {amcPlans.map((plan) => (
            <div
            key={plan.name}
            className={`relative flex flex-col border p-8 transition duration-300 md:p-10 ${
                plan.recommended
                ? "border-primary-red bg-primary-blue-dark shadow-2xl lg:-translate-y-4"
                : "border-slate-200 bg-white hover:-translate-y-2 hover:border-primary-red/40 hover:shadow-xl"
            }`}
            >
            {/* Recommended Badge */}
            {plan.recommended && (
                <div className="absolute left-8 top-0 -translate-y-1/2 bg-primary-red px-5 py-2 text-xs font-bold tracking-[0.18em] text-white">
                RECOMMENDED
                </div>
            )}

            {/* Plan Number / Accent */}
            <div
                className={`flex h-12 w-12 items-center justify-center text-sm font-bold ${
                plan.recommended
                    ? "bg-primary-red text-white"
                    : "bg-primary-blue-dark text-white"
                }`}
            >
                AMC
            </div>

            {/* Plan Name */}
            <h3
                className={`mt-7 text-2xl font-bold ${
                plan.recommended
                    ? "text-white"
                    : "text-primary-blue-dark"
                }`}
            >
                {plan.name}
            </h3>

            {/* Description */}
            <p
                className={`mt-4 leading-7 ${
                plan.recommended
                    ? "text-slate-300"
                    : "text-slate-600"
                }`}
            >
                {plan.description}
            </p>

            {/* Divider */}
            <div
                className={`my-8 h-px ${
                plan.recommended ? "bg-white/10" : "bg-slate-200"
                }`}
            />

            {/* Features */}
            <div className="space-y-4">
                {plan.features.map((feature) => (
                <div
                    key={feature}
                    className="flex items-start gap-3"
                >
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-primary-red text-white">
                    <Check size={13} strokeWidth={3} />
                    </div>

                    <span
                    className={`text-sm leading-6 ${
                        plan.recommended
                        ? "text-slate-200"
                        : "text-slate-600"
                    }`}
                    >
                    {feature}
                    </span>
                </div>
                ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-auto pt-10">
                <Link
                href="/contact"
                className={`inline-flex w-full items-center justify-center px-6 py-4 text-sm font-bold tracking-[0.12em] transition ${
                    plan.recommended
                    ? "bg-primary-red text-white hover:bg-red-700"
                    : "border border-primary-blue-dark text-primary-blue-dark hover:bg-primary-blue-dark hover:text-white"
                }`}
                >
                ENQUIRE NOW
                </Link>
            </div>
            </div>
        ))}
        </div>
    </div>
    </section>

    {/* WHY CHOOSE OUR MAINTENANCE SERVICE */}
    <section className="relative overflow-hidden bg-primary-blue-dark py-20 lg:py-28">
    {/* Decorative Elements */}
    <div className="absolute right-0 top-0 h-72 w-72 rounded-full border border-white/5" />
    <div className="absolute bottom-0 left-0 h-40 w-40 rounded-tr-full border border-white/5" />

    <div className="container-custom relative z-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-20">
        {/* LEFT CONTENT */}
        <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-primary-red" />

            <span className="text-xs font-bold tracking-[0.3em] text-primary-red">
                WHY CHOOSE OUR SERVICE
            </span>
            </div>

            {/* Heading */}
            <h2 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl">
            Maintenance Support
            <br />

            <span className="text-slate-300">
                You Can Depend On.
            </span>
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            Our maintenance approach is focused on helping keep your elevator
            system operating safely, efficiently and reliably through planned
            servicing and professional technical support.
            </p>

            {/* Benefits */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {maintenanceBenefits.map((benefit) => (
                <div
                key={benefit.title}
                className="border-t border-white/10 pt-6"
                >
                <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary-red text-white">
                    <CheckCircle2 size={21} />
                    </div>

                    <div>
                    <h3 className="text-lg font-bold text-white">
                        {benefit.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-400">
                        {benefit.description}
                    </p>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </div>

        {/* RIGHT IMAGE / VISUAL */}
        <div className="relative">
            {/* Image Frame */}
            <div className="relative min-h-[520px] overflow-hidden border border-white/10">
            <Image
                src="/images/maintenance/maintenance-hero.png"
                alt="Professional elevator maintenance service"
                fill
                className="object-cover"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-primary-blue-dark/30" />
            </div>

            {/* Floating Info Card */}
            <div className="relative -mt-20 ml-auto mr-6 max-w-sm border border-white/10 bg-[#243B5A] p-7 shadow-2xl md:mr-10 md:p-8">
            <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-primary-red text-white">
                <Wrench size={26} />
                </div>

                <div>
                <p className="text-xs font-bold tracking-[0.2em] text-primary-red">
                    PROFESSIONAL CARE
                </p>

                <h3 className="mt-2 text-xl font-bold text-white">
                    Reliable Service.
                    <br />
                    Better Performance.
                </h3>
                </div>
            </div>

            <div className="my-6 h-px bg-white/10" />

            <p className="text-sm leading-7 text-slate-300">
                Planned maintenance and professional support designed to help
                maintain dependable elevator performance over time.
            </p>
            </div>
        </div>
        </div>
    </div>
    </section>

          {/* MAINTENANCE ENQUIRY CTA */}
      <section className="relative overflow-hidden bg-[#F7F8FA] py-20 lg:py-28">
        {/* Decorative Background */}
        <div className="absolute left-0 top-0 h-px w-40 bg-primary-red" />

        <div className="absolute right-0 top-0 h-72 w-72 rounded-full border border-primary-blue-dark/5" />

        <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full border border-primary-blue-dark/5" />

        <div className="container-custom relative z-10">
          <div className="border border-slate-200 bg-white px-7 py-10 shadow-sm md:px-12 md:py-14 lg:px-16 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
              
              {/* Left Content */}
              <div>
                {/* Eyebrow */}
                <div className="flex items-center gap-3">
                  <span className="h-px w-12 bg-primary-red" />

                  <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                    MAINTENANCE SUPPORT
                  </span>
                </div>

                {/* Heading */}
                <h2 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-primary-blue-dark md:text-5xl">
                  Keep Your Elevators Moving
                  <br />

                  <span className="text-slate-500">
                    With Reliable AMC Support.
                  </span>
                </h2>

                {/* Description */}
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                  Speak with our team to discuss your elevator maintenance
                  requirements, service plans and AMC support. We&apos;ll help
                  you find a reliable maintenance solution for your system.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Link
                  href="/contact"
                  className="inline-flex min-w-[220px] items-center justify-center bg-primary-red px-8 py-4 text-sm font-bold tracking-[0.15em] text-white transition hover:bg-red-700"
                >
                  GET A QUOTE
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-w-[220px] items-center justify-center border border-primary-blue-dark/20 px-8 py-4 text-sm font-bold tracking-[0.15em] text-primary-blue-dark transition hover:border-primary-red hover:text-primary-red"
                >
                  CONTACT US
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}