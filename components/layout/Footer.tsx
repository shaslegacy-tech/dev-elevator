import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Elevators", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Maintenance", href: "/maintenance" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#07162F] text-white">
      <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-[#D4A017]/10" />
      <div className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-[#D4A017]/10" />
      <div className="container-custom relative py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-[1.35fr_.75fr_1.2fr]">
          <div>
            <Link href="/" aria-label="DEV ELEVATORS home" className="inline-flex items-center gap-3">
              <Image src="/images/logo/dev-elevator-icon.png" alt="" width={72} height={72} className="h-14 w-14 object-contain" />
              <span className="flex flex-col leading-none">
                <span className="text-2xl font-black tracking-[.08em]">DEV</span>
                <span className="mt-1 text-sm font-extrabold tracking-[.15em]">ELEVATORS</span>
                <span className="mt-2 text-[8px] font-semibold tracking-[.16em] text-slate-400">ELEVATING PEOPLE &amp; SPACES</span>
              </span>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">{siteConfig.descriptor}</p>
            <p className="mt-3 max-w-md text-xs font-semibold leading-6 tracking-wide text-[#D9B653]">{siteConfig.serviceStrip}</p>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.18em] text-[#E6B93F]">Explore</h2>
            <ul className="mt-6 space-y-3">
              {quickLinks.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-[#E6B93F]"><ArrowUpRight size={15}/>{link.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.18em] text-[#E6B93F]">Contact DEV ELEVATORS</h2>
            <div className="mt-6 space-y-5 text-sm text-slate-300">
              <a className="flex items-start gap-3 transition hover:text-white" href={`tel:${siteConfig.phoneRaw}`}><Phone size={18} className="mt-0.5 shrink-0 text-[#D4A017]"/><span>{siteConfig.phone}<br/>{siteConfig.alternatePhone}</span></a>
              <a className="flex items-start gap-3 transition hover:text-white" href={`mailto:${siteConfig.email}`}><Mail size={18} className="mt-0.5 shrink-0 text-[#D4A017]"/>{siteConfig.email}</a>
              <a className="flex items-start gap-3 transition hover:text-white" href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={18} className="mt-0.5 shrink-0 text-[#D4A017]"/><span>{siteConfig.address}</span></a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-7">
          <h2 className="text-sm font-bold uppercase tracking-[.18em] text-[#E6B93F]">Follow Us</h2>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {[
              { label: "Facebook", href: "https://www.facebook.com/" },
              { label: "LinkedIn", href: "https://www.linkedin.com/" },
              { label: "Twitter", href: "https://twitter.com/" },
              { label: "Instagram", href: "https://www.instagram.com/" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-300 transition hover:text-[#E6B93F]"
                aria-label={`DEV ELEVATORS on ${social.label} (sample link)`}
              >
                {social.label}
              </a>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-500">Sample social links — replace with DEV ELEVATORS’ official profile URLs when available.</p>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DEV ELEVATORS. All rights reserved.</p>
          <p>Ulwe, Navi Mumbai, Maharashtra</p>
        </div>
        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row">
          <p>Designed &amp; developed by <a href="https://tejovik.com" target="_blank" rel="noopener noreferrer" className="font-bold tracking-wide text-[#E6B93F] transition hover:text-white">TejoVik</a></p>
          <a href="https://tejovik.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition hover:text-[#E6B93F]">tejovik.com <ArrowUpRight size={13} /></a>
        </div>
      </div>
    </footer>
  );
}
