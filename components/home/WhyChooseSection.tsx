import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  BadgeCheck,
  Headphones,
  Settings,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Safety & Reliability",
    description:
      "Reliable elevator solutions designed with safety, quality and dependable performance in mind.",
  },
  {
    icon: Settings,
    title: "Customized Solutions",
    description:
      "Elevator solutions tailored to your building requirements, space and operational needs.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Components",
    description:
      "We focus on durable components and professional workmanship for long-term performance.",
  },
  {
    icon: Wrench,
    title: "Expert Installation",
    description:
      "Professional installation services focused on smooth operation and dependable results.",
  },
  {
    icon: Zap,
    title: "Modern Technology",
    description:
      "Efficient elevator systems designed to meet modern performance and building requirements.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Professional maintenance and support to help keep your elevators operating smoothly.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="overflow-hidden bg-primary-blue py-16 md:py-20 lg:py-24">
      <div className="container-custom mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left Image Section */}
          <div className="relative">
            {/* Red Accent */}
            <div className="absolute -left-5 -top-5 h-28 w-28 border-l-[5px] border-t-[5px] border-primary-red" />

            <div className="relative overflow-hidden rounded-lg">
              <Image
                src="/images/why-choose-us.jpeg"
                alt="Dev Elevator professional service"
                width={800}
                height={900}
                className="h-[560px] w-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/70 via-transparent to-transparent" />

              {/* Experience Card */}
              <div className="absolute bottom-0 left-0 bg-primary-red px-8 py-7 text-white">
                <p className="text-4xl font-extrabold">10+</p>

                <p className="mt-1 text-xs font-bold uppercase tracking-[0.25em] text-white/80">
                  Years Experience
                </p>
              </div>
            </div>

            {/* Bottom Right Accent */}
            <div className="absolute -bottom-5 -right-5 h-28 w-28 border-b-[5px] border-r-[5px] border-primary-red" />
          </div>

          {/* Right Content */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-primary-red" />

              <p className="section-eyebrow text-red-400">
                Why Choose Us
              </p>
            </div>

            <h2 className="mt-6 text-3xl font-bold sm:text-4xl md:text-5xl leading-tight text-white">
              Trusted Vertical
              <br />
              Mobility Solutions.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-300">
              At Dev Elevator, we combine quality products, professional
              expertise and dependable service to deliver elevator solutions
              that customers can trust for years.
            </p>

            {/* Feature Grid */}
            <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="group">
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-primary-red transition duration-300 group-hover:bg-primary-red group-hover:text-white">
                        <Icon size={22} strokeWidth={1.8} />
                      </div>

                      <div>
                        <h3 className="font-bold text-white">
                          {feature.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-400">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 bg-primary-red px-7 py-4 text-sm font-bold text-white transition duration-300 hover:bg-red-700"
            >
              Get a Free Consultation

              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}