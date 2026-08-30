import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ScrollToTop from "@/components/shared/ScrollToTop";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dev Elevators | Move Safely, Reach Easily",
    template: "%s | Dev Elevators",
  },

  description:
    "Dev Elevators provides modern, safe and reliable elevator solutions for residential, commercial and industrial buildings.",

  keywords: [
    "Elevator",
    "Lift",
    "Passenger Elevator",
    "Home Elevator",
    "Hospital Elevator",
    "Goods Elevator",
    "Elevator Maintenance",
    "AMC",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />

        <main className="overflow-x-hidden">
          {children}
        </main>

        <Footer />
        <FloatingWhatsApp />
        <ScrollToTop />
      </body>
    </html>
  );
}