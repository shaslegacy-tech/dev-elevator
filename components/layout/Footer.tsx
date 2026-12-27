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
    <footer className="bg-primary-blue-dark text-white">
      <div className="container-custom py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-[1.4fr_.8fr_1.2fr]">
          <div>
            <Link href="/" className="inline-flex flex-col border-l-2 border-primary-red pl-4" aria-label="DEV ELEVATORS home">
              <span className="text-3xl font-black tracking-widest">DEV</span>
              <span className="text-xl font-extrabold tracking-[.22em]">ELEVATORS</span>
              <span className="mt-2 text-[9px] font-semibold tracking-[.14em] text-slate-400">LIFT CONTRACTORS</span>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">{siteConfig.descriptor}</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">{siteConfig.serviceStrip}</p>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.18em] text-primary-red">Explore</h2>
            <ul className="mt-6 space-y-3">
              {quickLinks.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-primary-red"><ArrowUpRight size={15}/>{link.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[.18em] text-primary-red">Contact DEV ELEVATORS</h2>
            <div className="mt-6 space-y-5 text-sm text-slate-300">
              <a className="flex items-start gap-3 hover:text-white" href={`tel:${siteConfig.phoneRaw}`}><Phone size={18} className="mt-0.5 shrink-0 text-primary-red"/><span>{siteConfig.phone}<br/>{siteConfig.alternatePhone}</span></a>
              <a className="flex items-start gap-3 hover:text-white" href={`mailto:${siteConfig.email}`}><Mail size={18} className="mt-0.5 shrink-0 text-primary-red"/>{siteConfig.email}</a>
              <a className="flex items-start gap-3 hover:text-white" href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={18} className="mt-0.5 shrink-0 text-primary-red"/><span>{siteConfig.address}</span></a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DEV ELEVATORS. All rights reserved.</p>
          <p>Ulwe, Navi Mumbai, Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}