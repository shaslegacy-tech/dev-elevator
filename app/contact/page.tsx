"use client";

import { useState } from "react";\nimport { siteConfig } from "@/data/site";
import Image from "next/image";
import Link from "next/link";
import {
//   ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Headphones,
  Mail,
  MapPin,
  MapPinned,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";

export default function ContactPage() {
    const contactOptions = [
        {
            title: "Call Us",
            description:
            "Speak directly with our team about your elevator requirements.",
            value: siteConfig.phone,
            href: `tel:${siteConfig.phoneRaw}`,
            icon: Phone,
            primary: true,
        },
        {
            title: "WhatsApp",
            description:
            "Send us your enquiry and get quick assistance from our team.",
            value: "Chat With Us",
            href: `https://wa.me/${siteConfig.whatsapp}`,
            icon: MessageCircle,
        },
        {
            title: "Email Us",
            description:
            "Share your project or service requirements with us by email.",
            value: siteConfig.email,
            href: `mailto:${siteConfig.email}`,
            icon: Mail,
        },
        {
            title: "Visit Us",
            description:
            "Visit our office and discuss your elevator requirements with us.",
            value: siteConfig.address,
            href: "#location",
            icon: MapPin,
        },
    ];

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        subject: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (
        event: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
        ) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setIsSubmitting(true);

        try {
            const enquiryData = {
                ...formData,
                source: "Contact Form",
            };

            const response = await fetch(
                "https://script.google.com/macros/s/AKfycbyNxI4cCkoX0ljUBL7xlGPxHjMI_a31bC9-PutJ6tGWOgtijwsjkEZP9TKev37XrOsHNg/exec",
                {
                    method: "POST",
                    body: JSON.stringify(enquiryData),
                }
            );

            if (!response.ok) {
                throw new Error("Failed to submit enquiry");
            }

            console.log("Contact enquiry saved:", formData);

            setSubmitted(true);
        } catch (error) {
            console.error("Enquiry submission error:", error);

            alert(
                "Something went wrong while sending your enquiry. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };
  return (
    <main>
      {/* CONTACT HERO */}
        <section className="relative min-h-[500px] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/images/contact/contact-hero.png"
          alt="Contact DEV ELEVATORS for elevator solutions"
          fill
          priority
          className="object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-primary-blue-dark/85" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-blue-dark via-primary-blue-dark/90 to-primary-blue-dark/45" />

        {/* Decorative Accent */}
        <div className="absolute bottom-0 left-0 h-1 w-40 bg-primary-red" />

        {/* Content */}
        <div className="container-custom relative z-10 flex min-h-[500px] flex-col justify-center py-24">
          {/* Breadcrumb */}
          <div className="mb-12 flex items-center gap-2 text-sm">
            <Link
              href="/"
              className="font-medium text-slate-300 transition hover:text-white"
            >
              Home
            </Link>

            <ChevronRight
              size={16}
              className="text-slate-500"
            />

            <span className="text-primary-red">
              Contact Us
            </span>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:items-end">
            {/* Left Content */}
            <div>
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <span className="h-px w-12 bg-primary-red" />

                <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                  GET IN TOUCH
                </span>
              </div>

              {/* Heading */}
              <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
                Let&apos;s Start a
                <br />

                <span className="text-slate-300">
                  Conversation.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                Have a question, project requirement or service enquiry?
                Our team is here to help you find the right elevator solution
                and provide the support you need.
              </p>
            </div>

            {/* Right Contact Info Card */}
            <div className="border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary-red text-white">
                  <Headphones size={24} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Expert Support
                  </h2>

                  <p className="mt-2 leading-7 text-slate-300">
                    Speak with our team about elevator solutions,
                    installation, maintenance and service requirements.
                  </p>
                </div>
              </div>

              <div className="my-6 h-px bg-white/10" />

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 text-primary-red">
                  <MessageCircle size={23} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Project Enquiries
                  </h2>

                  <p className="mt-2 leading-7 text-slate-300">
                    Tell us about your building and requirements, and we&apos;ll
                    help you explore the right solution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </section>

      {/* QUICK CONTACT OPTIONS */}
        <section className="relative overflow-hidden bg-[#F7F8FA] py-20 lg:py-28">
        {/* Decorative Accent */}
        <div className="absolute left-0 top-0 h-px w-40 bg-primary-red" />

        <div className="container-custom relative z-10">
            {/* Section Heading */}
            <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-4">
                <span className="h-px w-10 bg-primary-red" />

                <span className="text-xs font-bold tracking-[0.3em] text-primary-red">
                CONTACT INFORMATION
                </span>

                <span className="h-px w-10 bg-primary-red" />
            </div>

            <h2 className="mt-6 text-4xl font-bold leading-tight text-primary-blue-dark md:text-5xl">
                Choose the Best Way
                <br />

                <span className="text-slate-500">
                to Reach Our Team.
                </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                Whether you have a new project requirement, need maintenance support
                or simply want to know more about our elevator solutions, our team is
                ready to assist you.
            </p>
            </div>

            {/* Contact Cards */}
            <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {contactOptions.map((option) => {
                const Icon = option.icon;

                return (
                <Link
                    key={option.title}
                    href={option.href}
                    className={`group flex min-h-[280px] flex-col border p-7 transition duration-300 md:p-8 ${
                    option.primary
                        ? "border-primary-blue-dark bg-primary-blue-dark"
                        : "border-slate-200 bg-white hover:-translate-y-1 hover:border-primary-red/40 hover:shadow-xl"
                    }`}
                >
                    {/* Icon */}
                    <div
                    className={`flex h-14 w-14 items-center justify-center transition ${
                        option.primary
                        ? "bg-primary-red text-white"
                        : "bg-[#F7F8FA] text-primary-blue-dark group-hover:bg-primary-red group-hover:text-white"
                    }`}
                    >
                    <Icon size={25} strokeWidth={1.8} />
                    </div>

                    {/* Title */}
                    <h3
                    className={`mt-7 text-xl font-bold ${
                        option.primary
                        ? "text-white"
                        : "text-primary-blue-dark"
                    }`}
                    >
                    {option.title}
                    </h3>

                    {/* Description */}
                    <p
                    className={`mt-4 text-sm leading-7 ${
                        option.primary
                        ? "text-slate-300"
                        : "text-slate-600"
                    }`}
                    >
                    {option.description}
                    </p>

                    {/* Bottom */}
                    <div className="mt-auto pt-7">
                    <div
                        className={`mb-4 h-px w-10 transition-all duration-300 group-hover:w-16 ${
                        option.primary ? "bg-primary-red" : "bg-primary-red"
                        }`}
                    />

                    <span
                        className={`text-sm font-bold ${
                        option.primary
                            ? "text-white"
                            : "text-primary-blue-dark group-hover:text-primary-red"
                        }`}
                    >
                        {option.value}
                    </span>
                    </div>
                </Link>
                );
            })}
            </div>
        </div>
        </section>

       {/* CONTACT / ENQUIRY FORM */}
        <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="container-custom">
            <div className="grid overflow-hidden border border-slate-200 lg:grid-cols-[0.9fr_1.1fr]">
            {/* LEFT INFORMATION PANEL */}
            <div className="relative overflow-hidden bg-primary-blue-dark px-7 py-12 md:px-10 lg:px-14 lg:py-16">
                {/* Decorative Elements */}
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/5" />

                <div className="absolute -bottom-16 -left-16 h-40 w-40 border border-white/5" />

                <div className="relative z-10">
                {/* Eyebrow */}
                <div className="flex items-center gap-3">
                    <span className="h-px w-12 bg-primary-red" />

                    <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                    SEND AN ENQUIRY
                    </span>
                </div>

                {/* Heading */}
                <h2 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl">
                    Tell Us How
                    <br />

                    <span className="text-slate-300">
                    We Can Help.
                    </span>
                </h2>

                {/* Description */}
                <p className="mt-7 max-w-md text-base leading-8 text-slate-300">
                    Share your elevator requirements with us and our team will help
                    you explore the right solution for your building, project or
                    maintenance needs.
                </p>

                {/* Benefits */}
                <div className="mt-10 space-y-5">
                    {[
                    "New elevator installation enquiries",
                    "Maintenance and AMC requirements",
                    "Spares and component support",
                    "Product and project consultations",
                    ].map((item) => (
                    <div
                        key={item}
                        className="flex items-center gap-4"
                    >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-primary-red text-white">
                        <CheckCircle2 size={18} />
                        </div>

                        <span className="text-sm leading-6 text-slate-200">
                        {item}
                        </span>
                    </div>
                    ))}
                </div>

                {/* Bottom Support */}
                <div className="mt-12 border-t border-white/10 pt-8">
                    <p className="text-xs font-bold tracking-[0.2em] text-primary-red">
                    NEED QUICK ASSISTANCE?
                    </p>

                    <p className="mt-3 text-lg font-semibold text-white">
                    Call or WhatsApp our team directly.
                    </p>
                </div>
                </div>
            </div>

            {/* RIGHT FORM PANEL */}
            <div className="bg-[#F7F8FA] px-7 py-12 md:px-10 lg:px-14 lg:py-16">
                {!submitted ? (
                <>
                    <div>
                    <h2 className="text-3xl font-bold text-primary-blue-dark md:text-4xl">
                        Send Us a Message
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
                        Fill in the form below and our team will get back to you
                        regarding your enquiry.
                    </p>
                    </div>

                    <form
                    onSubmit={handleSubmit}
                    className="mt-10 space-y-6"
                    >
                    {/* Name + Phone */}
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-bold text-primary-blue-dark"
                        >
                            Full Name *
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            className="w-full border border-slate-200 bg-white px-4 py-3.5 text-sm text-primary-blue-dark outline-none transition placeholder:text-slate-400 focus:border-primary-red"
                        />
                        </div>

                        <div>
                        <label
                            htmlFor="phone"
                            className="mb-2 block text-sm font-bold text-primary-blue-dark"
                        >
                            Phone Number *
                        </label>

                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                            className="w-full border border-slate-200 bg-white px-4 py-3.5 text-sm text-primary-blue-dark outline-none transition placeholder:text-slate-400 focus:border-primary-red"
                        />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-bold text-primary-blue-dark"
                        >
                        Email Address *
                        </label>

                        <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className="w-full border border-slate-200 bg-white px-4 py-3.5 text-sm text-primary-blue-dark outline-none transition placeholder:text-slate-400 focus:border-primary-red"
                        />
                    </div>

                    {/* Subject */}
                    <div>
                        <label
                        htmlFor="subject"
                        className="mb-2 block text-sm font-bold text-primary-blue-dark"
                        >
                        Enquiry Type *
                        </label>

                        <select
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full border border-slate-200 bg-white px-4 py-3.5 text-sm text-primary-blue-dark outline-none transition focus:border-primary-red"
                        >
                        <option value="">
                            Select enquiry type
                        </option>

                        <option value="New Elevator">
                            New Elevator Installation
                        </option>

                        <option value="Maintenance">
                            Maintenance / AMC
                        </option>

                        <option value="Spares">
                            Spares & Components
                        </option>

                        <option value="Project">
                            Project Enquiry
                        </option>

                        <option value="Other">
                            Other
                        </option>
                        </select>
                    </div>

                    {/* Message */}
                    <div>
                        <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-bold text-primary-blue-dark"
                        >
                        Your Message *
                        </label>

                        <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your requirements..."
                        className="w-full resize-none border border-slate-200 bg-white px-4 py-3.5 text-sm text-primary-blue-dark outline-none transition placeholder:text-slate-400 focus:border-primary-red"
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex w-full items-center justify-center gap-3 bg-primary-red px-7 py-4 text-sm font-bold tracking-[0.15em] text-[#0B1F44] transition hover:bg-primary-red-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                        {isSubmitting ? "SENDING..." : "SEND ENQUIRY"}

                        {!isSubmitting && <Send size={18} />}
                    </button>
                    </form>
                </>
                ) : (
                /* Success State */
                <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center bg-primary-red text-white">
                    <CheckCircle2 size={32} />
                    </div>

                    <h2 className="mt-7 text-3xl font-bold text-primary-blue-dark">
                    Thank You!
                    </h2>

                    <p className="mt-4 max-w-md leading-8 text-slate-600">
                    Your enquiry has been received. Our team will get back to you
                    as soon as possible.
                    </p>

                    <button
                    type="button"
                    onClick={() => {
                        setSubmitted(false);

                        setFormData({
                        name: "",
                        phone: "",
                        email: "",
                        subject: "",
                        message: "",
                        });
                    }}
                    className="mt-8 border border-primary-blue-dark px-7 py-3.5 text-sm font-bold tracking-wide text-primary-blue-dark transition hover:bg-primary-blue-dark hover:text-white"
                    >
                    SEND ANOTHER ENQUIRY
                    </button>
                </div>
                )}
            </div>
            </div>
        </div>
        </section>

        {/* LOCATION & GOOGLE MAP */}
        <section
        id="location"
        className="relative overflow-hidden bg-[#F7F8FA] py-20 lg:py-28"
        >
        {/* Decorative Accent */}
        <div className="absolute right-0 top-0 h-px w-40 bg-primary-red" />

        <div className="container-custom relative z-10">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
            
            {/* LEFT: LOCATION INFORMATION */}
            <div className="relative overflow-hidden bg-primary-blue-dark p-8 md:p-12 lg:p-14">
                {/* Decorative Elements */}
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/5" />

                <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full border border-white/5" />

                <div className="relative z-10">
                {/* Eyebrow */}
                <div className="flex items-center gap-3">
                    <span className="h-px w-12 bg-primary-red" />

                    <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                    VISIT OUR OFFICE
                    </span>
                </div>

                {/* Heading */}
                <h2 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl">
                    Let&apos;s Meet
                    <br />

                    <span className="text-slate-300">
                    and Discuss Your Project.
                    </span>
                </h2>

                {/* Description */}
                <p className="mt-7 max-w-md text-base leading-8 text-slate-300">
                    Visit our office to discuss your elevator requirements, explore
                    suitable solutions and speak with our team about your project.
                </p>

                {/* Address */}
                <div className="mt-10 flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary-red text-white">
                    <MapPinned size={23} />
                    </div>

                    <div>
                    <h3 className="font-bold text-white">
                        Our Location
                    </h3>

                    <p className="mt-2 max-w-sm text-sm leading-7 text-slate-300">
                        DEV ELEVATORS
                        <br />
                        Bamandongri, Sector 19B,
                        <br />
                        Ulwe, Navi Mumbai,
                        <br />
                        Maharashtra – 410206
                    </p>
                    </div>
                </div>

                {/* Office Hours */}
                <div className="mt-8 flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 text-primary-red">
                    <Clock3 size={22} />
                    </div>

                    <div>
                    <h3 className="font-bold text-white">
                        Working Hours
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-300">
                        Monday – Saturday
                        <br />
                        9:00 AM – 6:00 PM
                    </p>
                    </div>
                </div>

                {/* Directions Button */}
                <a
                    href={siteConfig.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-10 inline-flex items-center gap-3 bg-primary-red px-7 py-4 text-sm font-bold tracking-[0.12em] text-[#0B1F44] transition hover:bg-primary-red-dark"
                >
                    GET DIRECTIONS

                    <Navigation size={18} />
                </a>
                </div>
            </div>

            {/* RIGHT: GOOGLE MAP */}
            <div className="relative min-h-[500px] overflow-hidden border border-slate-200 bg-slate-200">
                <iframe
                title="DEV ELEVATORS Office Location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address)}&z=16&output=embed`}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                />

                {/* Map Label */}
                <div className="absolute left-6 top-6 bg-white px-5 py-4 shadow-lg">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center bg-primary-blue-dark text-white">
                    <MapPin size={19} />
                    </div>

                    <div>
                    <p className="text-xs font-bold tracking-[0.15em] text-primary-red">
                        DEV ELEVATORS
                    </p>

                    <p className="mt-1 text-sm font-semibold text-primary-blue-dark">
                        Office Location
                    </p>
                    </div>
                </div>
                </div>
            </div>

            </div>
        </div>
        </section>

        {/* FINAL CONTACT SUPPORT CTA */}
        <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        {/* Decorative Elements */}
        <div className="absolute left-0 top-0 h-px w-40 bg-primary-red" />

        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-primary-blue-dark/5" />

        <div className="absolute -bottom-28 -left-28 h-72 w-72 rounded-full border border-primary-blue-dark/5" />

        <div className="container-custom relative z-10">
            <div className="relative overflow-hidden border border-slate-200 bg-[#F7F8FA] px-7 py-12 md:px-12 md:py-14 lg:px-16 lg:py-16">
            {/* Inner Decorative Accent */}
            <div className="absolute right-0 top-0 h-1 w-32 bg-primary-red" />

            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
                {/* Left Content */}
                <div>
                {/* Eyebrow */}
                <div className="flex items-center gap-3">
                    <span className="h-px w-12 bg-primary-red" />

                    <span className="text-xs font-bold tracking-[0.25em] text-primary-red">
                    WE&apos;RE HERE TO HELP
                    </span>
                </div>

                {/* Heading */}
                <h2 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-primary-blue-dark md:text-5xl">
                    Need Quick Support?
                    <br />

                    <span className="text-slate-500">
                    Let&apos;s Talk Directly.
                    </span>
                </h2>

                {/* Description */}
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                    Whether you need assistance with a new elevator project,
                    maintenance support or product information, our team is ready
                    to help you with the next step.
                </p>

                {/* Quick Support Note */}
                <div className="mt-7 flex items-center gap-3 text-sm font-medium text-primary-blue-dark">
                    <span className="h-2 w-2 bg-primary-red" />

                    Prefer a faster response? Call or message us directly.
                </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="inline-flex min-w-[230px] items-center justify-center gap-3 bg-primary-red px-8 py-4 text-sm font-bold tracking-[0.12em] text-[#0B1F44] transition hover:bg-primary-red-dark"
                >
                    CALL OUR TEAM

                    <Phone size={18} />
                </a>

                <a
                    href={`https://wa.me/${siteConfig.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-w-[230px] items-center justify-center gap-3 border border-primary-blue-dark/20 bg-white px-8 py-4 text-sm font-bold tracking-[0.12em] text-primary-blue-dark transition hover:border-primary-red hover:text-primary-red"
                >
                    WHATSAPP US

                    <MessageCircle size={18} />
                </a>
                </div>
            </div>
            </div>
        </div>
        </section>
    </main>
  );
}