import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  CheckCircle2,
  Headphones,
  ShieldCheck,
  Wrench,
} from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "Preventive Maintenance",
    description:
      "Regular inspections and servicing to keep your elevators performing safely and efficiently.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Professional assistance and responsive support whenever your elevator systems need attention.",
  },
  {
    icon: Wrench,
    title: "Modernization Services",
    description:
      "Upgrade aging elevator systems with reliable and modern technology.",
  },
];

export default function MaintenanceSection() {
  return (
    <section className="relative overflow-hidden bg-primary-blue py-16 md:py-20 lg:py-24">
      {/* Background decoration */}
      <div className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full border border-white/10" />
      <div className="absolute -right-10 top-20 h-[380px] w-[380px] rounded-full border border-white/10" />

      <div className="container-custom relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          
          {/* Left Content */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-primary-red" />

              <p className="section-eyebrow text-primary-red">
                Maintenance & Support
              </p>
            </div>

            <h2 className="mt-6 text-3xl font-bold sm:text-4xl md:text-5xl leading-tight text-white">
              Keep Your Elevators
              <br />

              <span className="text-slate-300">
                Running Smoothly.
              </span>
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-300">
              From routine inspections to modernization and professional
              support, Dev Elevator helps keep your vertical transportation
              systems safe, reliable and efficient.
            </p>

            {/* Services */}
            <div className="mt-10 space-y-5">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="flex gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-primary-red">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="font-bold text-white">
                        {service.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-3 bg-primary-red px-7 py-4 font-bold text-white transition duration-300 hover:bg-red-700"
            >
              Get Maintenance Support

              <ArrowRight size={19} />
            </Link>
          </div>

          {/* Right Image */}
          <div className="relative">
            {/* Decorative red border */}
            <div className="absolute -right-5 -top-5 h-full w-full border-r-4 border-t-4 border-primary-red" />

            <div className="relative h-[520px] overflow-hidden">
              <Image
                src="/images/maintenance/elevator-maintenance.png"
                alt="Elevator maintenance technician"
                fill
                className="object-cover"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/70 via-transparent to-transparent" />

              {/* Experience Badge */}
              <div className="absolute bottom-0 left-0 bg-primary-red px-8 py-6">
                <p className="text-3xl font-extrabold text-white">
                  24/7
                </p>

                <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                  Service Support
                </p>
              </div>
            </div>

            {/* Small floating card */}
            <div className="absolute -bottom-8 -right-8 hidden bg-white p-6 shadow-xl md:block">
              <div className="flex items-center gap-3">
                <CheckCircle2
                  size={24}
                  className="text-primary-red"
                />

                <div>
                  <p className="font-bold text-primary-blue">
                    Reliable Service
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Trusted maintenance solutions
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}