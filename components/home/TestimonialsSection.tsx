import {
  Building2,
  HeartPulse,
  House,
  Settings,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";

const capabilities = [
  { icon: House, title: "Passenger & Home Lifts", description: "Lift options for residential buildings, apartments and private homes." },
  { icon: Building2, title: "Commercial Applications", description: "Elevator solutions planned around building use and movement requirements." },
  { icon: HeartPulse, title: "Hospital Lifts", description: "Spacious lift solutions for healthcare environments and patient movement." },
  { icon: Truck, title: "Goods Lifts", description: "Practical lifting solutions for moving materials and goods." },
  { icon: Wrench, title: "Installation & Renovation", description: "New lift installation and renovation services for existing buildings." },
  { icon: Settings, title: "AMC & Modernization", description: "Maintenance, annual service support and modernization solutions." },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <div className="container-custom mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#D4A017]" />
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">Complete Lift Services</p>
            <span className="h-px w-12 bg-[#D4A017]" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold leading-tight text-[#0B1F44] sm:text-4xl md:text-5xl">
            Solutions Across<br /><span className="text-[#9A6E08]">Everyday Applications.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#596273]">
            Explore the lift categories and services offered by DEV ELEVATORS, from new installations and renovation to maintenance and modernization.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="group border border-[#E6E8EB] bg-[#F8F9FB] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D4A017]/70 hover:bg-white hover:shadow-[0_14px_34px_rgba(11,31,68,0.09)]">
                <div className="flex h-12 w-12 items-center justify-center border border-[#D4A017]/50 bg-[#0B1F44] text-[#E6B93F] transition group-hover:bg-[#D4A017] group-hover:text-[#0B1F44]"><Icon size={23} strokeWidth={1.8} /></div>
                <h3 className="mt-6 text-lg font-extrabold text-[#0B1F44]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#596273]">{item.description}</p>
                <div className="mt-6 h-[2px] w-10 bg-[#D4A017] transition-all duration-300 group-hover:w-16" />
              </article>
            );
          })}
        </div>
        <div className="mt-12 flex justify-center">
          <div className="inline-flex items-center gap-3 border border-[#D4A017]/50 bg-[#0B1F44] px-6 py-4 text-sm font-bold text-white">
            <ShieldCheck size={19} className="text-[#E6B93F]" />
            Installation • Renovation • Maintenance • Modernization
          </div>
        </div>
      </div>
    </section>
  );
}
