import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ScrollToTop from "@/components/shared/ScrollToTop";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";
import { siteConfig } from "@/data/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://dev-elevator.vercel.app"),
  title: {
    default: "DEV ELEVATORS | Lift Installation & Maintenance in Navi Mumbai",
    template: "%s | DEV ELEVATORS",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "lift contractors Ulwe",
    "elevator installation Navi Mumbai",
    "lift maintenance Navi Mumbai",
    "passenger lift",
    "home lift",
    "goods lift",
    "hospital lift",
    "lift renovation",
    "elevator AMC",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "DEV ELEVATORS | Lift Contractors in Ulwe, Navi Mumbai",
    description: siteConfig.description,
    url: "https://dev-elevator.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "DEV ELEVATORS | Lift Contractors in Navi Mumbai",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="overflow-x-hidden">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <ScrollToTop />
      </body>
    </html>
  );
}