import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Award,
  Headphones,
  ShieldCheck,
  Wrench,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "Reliable elevator solutions designed with safety, quality and smooth operation in mind.",
  },
  {
    icon: Award,
    title: "Quality Focused",
    description:
      "Premium components and professional workmanship for long-lasting performance.",
  },
  {
    icon: Wrench,
    title: "Expert Service",
    description:
      "Professional installation, modernization and maintenance support for your elevators.",
  },
];

const stats = [
  {
    value: "500+",
    label: "Projects Completed",
  },
  {
    value: "10+",
    label: "Years of Experience",
  },
  {
    value: "24/7",
    label: "Support Available",
  },
  {
    value: "100%",
    label: "Customer Commitment",
  },
];

export default function AboutSection() {
  return (
    <>
      {/* =====================================
          ABOUT SECTION
      ===================================== */}
      <section className="py-16 md:py-20 lg:py-24 bg-white">
        <div className="container-custom grid items-center gap-14 lg:grid-cols-2 lg:gap-20 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {/* LEFT - IMAGE */}
          <div className="relative">
            {/* Red decorative block */}
            <div className="absolute -left-5 -top-5 hidden h-28 w-28 bg-primary-red lg:block" />

            {/* Image */}
            <div className="relative z-10 overflow-hidden rounded-lg">
              <Image
                src="/images/about/elevator-about.jpeg"
                alt="Dev Elevator professional elevator solutions"
                width={800}
                height={950}
                className="h-[520px] w-full object-cover"
              />

              {/* Experience badge */}
              <div className="absolute bottom-0 left-0 bg-primary-blue px-8 py-6 text-white shadow-xl">
                <div className="text-4xl font-extrabold">
                  10+
                </div>

                <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-100">
                  Years Experience
                </div>
              </div>
            </div>

            {/* Bottom accent */}
            <div className="absolute -bottom-5 -right-5 hidden h-28 w-28 border-[10px] border-primary-red lg:block" />
          </div>

          {/* RIGHT - CONTENT */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-primary-red" />

              <p className="section-eyebrow text-primary-red">
                About Dev Elevator
              </p>
            </div>
            <h2 className="mt-6 text-3xl font-bold sm:text-4xl md:text-5xl leading-tight text-primary-blue">
              Engineering Better
              <br />

              <span className="text-slate-800">
                Vertical Mobility.
              </span>
            </h2>

            <p className="mt-7 leading-8 text-slate-600">
              Dev Elevator provides reliable elevator solutions for
              residential, commercial and industrial buildings. Our focus
              is simple — deliver safe, efficient and dependable vertical
              transportation solutions built around customer requirements.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              From new elevator installation to modernization, maintenance
              and professional support, our team works to ensure smooth
              operation and long-term reliability.
            </p>

            {/* Features */}
            <div className="mt-9 space-y-6">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex gap-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-red-50 text-primary-red">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="font-bold text-primary-blue">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <Link
              href="/about"
              className="mt-10 inline-flex items-center gap-3 font-bold text-primary-red transition hover:gap-4"
            >
              Discover More About Us
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================
          STATISTICS SECTION
      ===================================== */}
      <section className="bg-primary-blue py-16 md:py-20 lg:py-24">
        <div className="container-custom grid divide-y divide-white/15 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="py-12 text-center text-white"
            >
              <div className="text-4xl font-extrabold md:text-5xl">
                {stat.value}
              </div>

              <div className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-blue-200">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}