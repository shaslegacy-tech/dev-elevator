import React from "react";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const ContactSection = () => {
  return (
    <section className="bg-slate-50 py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-red-600" />

            <span className="text-xs font-bold tracking-[0.22em] text-red-600">
              GET IN TOUCH
            </span>

            <span className="h-px w-12 bg-red-600" />
          </div>

          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl leading-tight text-[#243d63]">
            Ready to Elevate Your Building?
            <br />
            Let&apos;s Discuss Your Requirements.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-500">
            Get in touch with our team for expert guidance, professional
            elevator solutions and a customized quote for your project.
          </p>
        </div>

        {/* Content */}
        <div className="grid items-stretch overflow-hidden lg:grid-cols-[0.85fr_1.15fr]">

          {/* Left Contact Information */}
          <div className="flex flex-col bg-[#243d63] p-8 text-white md:p-10 lg:p-12">

            <p className="text-xs font-bold tracking-[0.2em] text-red-500">
              CONTACT INFORMATION
            </p>

            <h3 className="mt-4 text-3xl font-bold leading-tight">
              Let&apos;s Start a Conversation.
            </h3>

            <p className="mt-5 max-w-md leading-7 text-slate-300">
              Whether you need a new elevator installation, modernization or
              reliable maintenance support, our team is ready to help.
            </p>

            {/* Contact Items */}
            <div className="mt-10 space-y-7">

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white/10">
                  <Phone size={20} className="text-red-500" />
                </div>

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
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white/10">
                  <Mail size={20} className="text-red-500" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Email Us
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    info@develevator.com
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white/10">
                  <MapPin size={20} className="text-red-500" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Visit Us
                  </p>

                  <p className="mt-1 max-w-xs text-sm leading-6 text-slate-300">
                    Your Office Address,
                    <br />
                    City, State, India
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white/10">
                  <Clock3 size={20} className="text-red-500" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Working Hours
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    Mon - Sat: 9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Quote Form */}
          <div className="bg-white p-8 shadow-sm md:p-10 lg:p-12">

            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-red-600">
                REQUEST A QUOTE
              </p>

              <h3 className="mt-3 text-3xl font-bold text-[#243d63]">
                Tell Us About Your Project
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Fill out the form and our team will get back to you shortly.
              </p>
            </div>

            <form className="mt-8 space-y-5">

              {/* Name + Phone */}
              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#243d63]">
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full border border-slate-200 px-4 py-3.5 text-sm outline-none transition focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#243d63]">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    className="w-full border border-slate-200 px-4 py-3.5 text-sm outline-none transition focus:border-red-500"
                  />
                </div>

              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#243d63]">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-slate-200 px-4 py-3.5 text-sm outline-none transition focus:border-red-500"
                />
              </div>

              {/* Service */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#243d63]">
                  Service Required
                </label>

                <select className="w-full border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-500 outline-none transition focus:border-red-500">
                  <option value="">Select a service</option>
                  <option>New Elevator Installation</option>
                  <option>Elevator Modernization</option>
                  <option>Maintenance & Support</option>
                  <option>Home Elevator</option>
                  <option>Hospital Elevator</option>
                  <option>Goods Elevator</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#243d63]">
                  Project Details
                </label>

                <textarea
                  rows={5}
                  placeholder="Tell us about your project requirements..."
                  className="w-full resize-none border border-slate-200 px-4 py-3.5 text-sm outline-none transition focus:border-red-500"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-red-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Request a Free Quote

                <ArrowRight size={18} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;