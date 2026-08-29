import React from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  const quickLinks = [
    "Home",
    "About Us",
    "Products",
    "Projects",
    "Maintenance",
    "Contact",
  ];

  const services = [
    "Passenger Elevators",
    "Home Elevators",
    "Hospital Elevators",
    "Goods Elevators",
    "MRL Elevators",
    "Maintenance & Support",
  ];

  return (
    <footer className="bg-[#1d3354] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-12">

        {/* Main Footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">

          {/* Company Info */}
          <div>
            <a
              href="#"
              className="inline-block text-3xl font-bold tracking-tight"
            >
              DEV<span className="text-red-500">ELEVATOR</span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-300">
              Delivering reliable, safe and modern vertical mobility solutions
              for residential, commercial, healthcare and industrial spaces.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:bg-red-600 hover:border-red-600"
                >
                <FaFacebookF size={16} />
                </a>

                <a
                href="#"
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:bg-red-600 hover:border-red-600"
                >
                <FaInstagram size={17} />
                </a>

                <a
                href="#"
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition hover:bg-red-600 hover:border-red-600"
                >
                <FaLinkedinIn size={16} />
                </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold">
              Quick Links
            </h3>

            <div className="mt-6 h-px w-10 bg-red-500" />

            <ul className="mt-6 space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="group flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
                  >
                    <ArrowUpRight
                      size={15}
                      className="text-red-500 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />

                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold">
              Our Services
            </h3>

            <div className="mt-6 h-px w-10 bg-red-500" />

            <ul className="mt-6 space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="group flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
                  >
                    <ArrowUpRight
                      size={15}
                      className="text-red-500 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />

                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold">
              Contact Us
            </h3>

            <div className="mt-6 h-px w-10 bg-red-500" />

            <div className="mt-6 space-y-5">

              {/* Phone */}
              <div className="flex gap-3">
                <Phone
                  size={18}
                  className="mt-1 shrink-0 text-red-500"
                />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Call Us
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    +91 XXXXX XXXXX
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-3">
                <Mail
                  size={18}
                  className="mt-1 shrink-0 text-red-500"
                />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Email Us
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    info@develevator.com
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-3">
                <MapPin
                  size={18}
                  className="mt-1 shrink-0 text-red-500"
                />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Visit Us
                  </p>

                  <p className="mt-1 text-sm leading-6 text-slate-300">
                    Your Office Address,
                    <br />
                    City, State, India
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="my-12 border-t border-white/10" />

        {/* Bottom Footer */}
        <div className="flex flex-col gap-5 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} Dev Elevator. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-6">
            <a
              href="#"
              className="transition hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="transition hover:text-white"
            >
              Terms & Conditions
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;