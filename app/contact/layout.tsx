import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact DEV ELEVATORS | Lift Enquiries in Ulwe, Navi Mumbai",
  description:
    "Contact DEV ELEVATORS in Ulwe, Navi Mumbai for lift installation, renovation, AMC, maintenance, spares and elevator project enquiries. Call, WhatsApp or email our team.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact DEV ELEVATORS | Ulwe, Navi Mumbai",
    description:
      "Get in touch with DEV ELEVATORS for lift installation, maintenance and project enquiries in Navi Mumbai.",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
