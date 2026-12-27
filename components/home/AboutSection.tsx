import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Wrench, Settings } from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Safety-focused solutions", description: "Lift solutions planned with safety, quality and dependable operation in mind." },
  { icon: Wrench, title: "Installation & renovation", description: "New lift installation and renovation services for a range of building requirements." },
  { icon: Settings, title: "Maintenance & modernization", description: "Ongoing maintenance and modernization solutions to support elevator performance." },
];

const serviceTypes = ["Passenger Lifts", "Home Lifts", "Goods Lifts", "Hospital Lifts"];

export default function AboutSection() {
  return (
    <>
      <section className="bg-white py-16 md:py-20 lg:py-24">
        <div className="container-custom mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="absolute -left-4 -top-4 hidden h-28 w-28 border-l-4 border-t-4 border-[#D4A017] lg:block" />
            <div className="relative z-10 overflow-hidden border border-[#E6E8EB]">
              <Image src="/images/about/elevator-about.jpeg" alt="Modern elevator installation" width={800} height={950} className="h-[420px] w-full object-cover sm:h-[520px]" />
              <div className="absolute bottom-0 left-0 bg-[#0B1F44] px-7 py-5 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E6B93F]">DEV ELEVATORS</p>
                <p className="mt-1 text-xl font-extrabold">Elevating People & Spaces</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 hidden h-24 w-24 border-b-4 border-r-4 border-[#D4A017] lg:block" />
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-[#D4A017]" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">About DEV ELEVATORS</p>
            </div>
            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-[#0B1F44] sm:text-4xl md:text-5xl">
              Complete Lift Solutions
              <br /><span className="text-[#9A6E08]">For Modern Spaces.</span>
            </h2>
            <p className="mt-7 leading-8 text-[#596273]">
              DEV ELEVATORS provides lift installation, renovation and maintenance services for passenger, home, goods and hospital lifts. We work around each building’s requirements to support practical, dependable vertical mobility.
            </p>
            <p className="mt-5 leading-8 text-[#596273]">
              From selecting a suitable lift solution to installation and ongoing maintenance, our focus is on professional service and reliable operation.
            </p>
            <div className="mt-9 space-y-6">
              {features.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#D4A017]/40 bg-[#D4A017]/10 text-[#9A6E08]"><Icon size={23} /></div>
                  <div><h3 className="font-extrabold text-[#0B1F44]">{title}</h3><p className="mt-1 text-sm leading-6 text-[#596273]">{description}</p></div>
                </div>
              ))}
            </div>
            <Link href="/about" className="mt-9 inline-flex items-center gap-3 font-extrabold text-[#9A6E08] transition hover:gap-4">Discover More About Us <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
      <section className="bg-[#0B1F44] py-10 md:py-12">
        <div className="container-custom mx-auto max-w-7xl px-5 sm:px-6">
          <p className="text-center text-xs font-extrabold uppercase tracking-[0.2em] text-[#E6B93F]">Elevator Categories</p>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {serviceTypes.map((service) => <div key={service} className="border border-white/15 bg-white/[0.04] px-4 py-5 text-center text-sm font-bold text-white"><span className="text-[#E6B93F]">◆</span><p className="mt-2">{service}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
