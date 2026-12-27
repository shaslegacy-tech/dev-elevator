import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

const contactItems = [
  { icon: Phone, label: "Call our team", value: siteConfig.phone, href: `tel:${siteConfig.phoneRaw}` },
  { icon: Phone, label: "Alternate number", value: siteConfig.alternatePhone, href: `tel:${siteConfig.alternatePhoneRaw}` },
  { icon: Mail, label: "Email enquiries", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: MapPin, label: "Office location", value: siteConfig.address, href: siteConfig.mapUrl },
];

export default function ContactSection() {
  const whatsapp = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hello DEV ELEVATORS, I would like to enquire about your lift services.")}`;
  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <div className="container-custom">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-extrabold tracking-[.22em] text-primary-red">GET IN TOUCH</p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-primary-blue-dark sm:text-4xl md:text-5xl">Let’s Discuss Your Lift Requirements.</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">Speak with DEV ELEVATORS for lift installation, renovation, AMC and maintenance services in Ulwe and Navi Mumbai.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="bg-primary-blue-dark p-8 text-white md:p-10">
            <p className="text-xs font-bold tracking-[.2em] text-primary-red">CONTACT DETAILS</p>
            <h3 className="mt-4 text-2xl font-bold">We’re ready to help.</h3>
            <div className="mt-8 space-y-6">
              {contactItems.map(({icon: Icon,label,value,href}) => (
                <a key={label} href={href} target={label === "Office location" ? "_blank" : undefined} rel={label === "Office location" ? "noopener noreferrer" : undefined} className="flex gap-4 text-slate-200 transition hover:text-white">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-white/5 text-primary-red"><Icon size={19}/></span>
                  <span><span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</span><span className="mt-1 block text-sm leading-6">{value}</span></span>
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center border border-slate-200 bg-white p-8 shadow-sm md:p-12">
            <p className="text-xs font-bold tracking-[.2em] text-primary-red">HOW CAN WE ASSIST?</p>
            <h3 className="mt-4 text-3xl font-bold text-primary-blue-dark">Tell us what your building needs.</h3>
            <p className="mt-5 max-w-xl leading-8 text-slate-600">Contact us directly by phone, email or WhatsApp. Share your lift type, location and service requirement so our team can understand your enquiry.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-3 bg-primary-red px-6 text-sm font-extrabold text-primary-blue-dark transition hover:bg-primary-red-dark">Enquire on WhatsApp <ArrowRight size={17}/></a>
              <Link href="/contact" className="inline-flex min-h-12 items-center border border-primary-blue px-6 text-sm font-bold text-primary-blue transition hover:bg-primary-blue hover:text-white">Contact page</Link>
            </div>
            <p className="mt-8 border-t border-slate-100 pt-6 text-xs font-semibold tracking-[.13em] text-slate-500">{siteConfig.serviceStrip}</p>
          </div>
        </div>
      </div>
    </section>
  );
}