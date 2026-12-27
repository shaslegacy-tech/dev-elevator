import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Elevator Project Gallery | DEV ELEVATORS Navi Mumbai",
  description:
    "Explore illustrative elevator application concepts for residential, commercial, healthcare and home environments. Contact DEV ELEVATORS to discuss your project.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Elevator Project Gallery | DEV ELEVATORS Navi Mumbai",
    description:
      "Explore illustrative elevator application concepts for residential, commercial, healthcare and home environments. Contact DEV ELEVATORS to discuss your project.",
    type: "website",
  },
};

export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
