import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredProducts } from "@/data/products";
import {
  ShieldCheck,
  Gauge,
  Wrench,
  Sparkles,
} from "lucide-react";

export function generateStaticParams() {
  return featuredProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = featuredProducts.find((item) => item.slug === slug);
  if (!product) return { title: "Elevator Solutions", robots: { index: false, follow: false } };
  return {
    title: `${product.title} in Navi Mumbai`,
    description: `${product.shortDescription} Contact DEV ELEVATORS in Ulwe, Navi Mumbai for product enquiries, installation and service support.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: `${product.title} | DEV ELEVATORS`, description: product.shortDescription, type: "website" },
  };
}

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;

  const product = featuredProducts.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

    const relatedProducts = featuredProducts
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  return (
    <main>
        <section className="relative overflow-hidden bg-[#0B1F44]">
            {/* Decorative top line */}
            <div className="absolute left-0 top-0 h-1 w-32 bg-[#D4A017]" />

            {/* Decorative background blocks */}
            <div className="absolute right-0 top-0 h-40 w-40 bg-white/[0.03]" />
            <div className="absolute bottom-0 right-[12%] h-24 w-24 bg-[#D4A017]/90" />

            <div className="container-custom relative py-20 lg:py-28">
            {/* Breadcrumb */}
            <div className="mb-10 flex items-center gap-3 text-sm text-white/60">
                <Link
                href="/"
                className="transition-colors hover:text-[#9A6E08]"
                >
                Home
                </Link>

                <span>/</span>

                <Link
                href="/products"
                className="transition-colors hover:text-[#9A6E08]"
                >
                Products
                </Link>

                <span>/</span>

                <span className="text-white">
                {product.title}
                </span>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                {/* Left Content */}
                <div>
                <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.25em] text-[#9A6E08]">
                    <span className="h-px w-12 bg-[#D4A017]" />
                    ELEVATOR SOLUTIONS
                </p>

                <h1 className="max-w-xl text-5xl font-bold leading-tight text-white md:text-6xl">
                    {product.title}
                </h1>

                <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">
                    {product.shortDescription}
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <Link
                    href="/contact"
                    className="inline-flex items-center justify-center bg-[#D4A017] px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:opacity-90"
                    >
                    Get a Quote
                    </Link>

                    <Link
                    href="/contact"
                    className="inline-flex items-center justify-center border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:border-[#D4A017] hover:text-[#9A6E08]"
                    >
                    Contact Us
                    </Link>
                </div>

                {/* Trust Points */}
                <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium text-white/60">
                    <span>Safe & Reliable</span>
                    <span>Modern Design</span>
                    <span>Professional Support</span>
                </div>
                </div>

                {/* Right Product Image */}
                <div className="relative">
                {/* Decorative border */}
                <div className="absolute -left-4 -top-4 h-full w-full border border-white/10" />

                <div className="relative min-h-[380px] overflow-hidden md:min-h-[500px]">
                    <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                </div>

                {/* Product label */}
                <div className="absolute bottom-0 left-0 bg-[#D4A017] px-6 py-4">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                    Elevator Solutions
                    </span>
                </div>
                </div>
            </div>
            </div>
        </section>

      {/* Product Overview */}
        <section className="bg-white py-20 lg:py-28">
        <div className="container-custom">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Product Image */}
            <div className="relative">
                {/* Decorative background block */}
                <div className="absolute -left-5 -top-5 h-32 w-32 bg-[#D4A017]" />

                <div className="relative overflow-hidden">
                <Image
                    src={product.image}
                    alt={product.title}
                    width={900}
                    height={1100}
                    className="h-auto w-full object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                />
                </div>

                {/* Experience badge */}
                </div>

            {/* Product Content */}
            <div>
                <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.25em] text-[#9A6E08]">
                <span className="h-px w-12 bg-[#D4A017]" />
                PRODUCT OVERVIEW
                </p>

                <h2 className="max-w-xl text-4xl font-bold leading-tight text-[#0B1F44] md:text-5xl">
                Designed for Reliable
                <span className="block text-slate-500">
                    Everyday Mobility.
                </span>
                </h2>

                <p className="mt-7 text-base leading-8 text-slate-600 md:text-lg">
                {product.description ?? product.shortDescription}
                </p>

                <p className="mt-5 text-base leading-8 text-slate-500">
                Every Dev Elevator solution is designed with a focus on safety,
                smooth performance and long-term reliability. Our team works
                closely with each client to understand the building requirements
                and provide a solution that fits the space and intended usage.
                </p>

                {/* Overview Points */}
                <div className="mt-10 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
                <div>
                    <h3 className="text-lg font-bold text-[#0B1F44]">
                    Reliable Performance
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                    Designed to provide smooth, safe and dependable daily operation.
                    </p>
                </div>

                <div>
                    <h3 className="text-lg font-bold text-[#0B1F44]">
                    Built Around Your Needs
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                    Solutions selected according to your building and mobility requirements.
                    </p>
                </div>
                </div>
            </div>
            </div>
        </div>
        </section>

        {/* Product Features & Benefits */}
        <section className="bg-slate-50 py-20 lg:py-28">
        <div className="container-custom">
            {/* Section Heading */}
            <div className="max-w-2xl">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.25em] text-[#9A6E08]">
                <span className="h-px w-12 bg-[#D4A017]" />
                PRODUCT BENEFITS
            </p>

            <h2 className="text-4xl font-bold leading-tight text-[#0B1F44] md:text-5xl">
                Built for Performance.
                <span className="block text-slate-500">
                Designed for Everyday Use.
                </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600 md:text-lg">
                Our elevator solutions are designed to deliver a dependable balance
                of safety, comfort, performance and long-term reliability.
            </p>
            </div>

            {/* Feature Cards */}
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {/* Feature 1 */}
            <div className="group border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A017] hover:shadow-xl">
                <div className="flex h-14 w-14 items-center justify-center bg-[#D4A017] text-white">
                <ShieldCheck size={28} strokeWidth={1.8} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#0B1F44]">
                Safe & Secure
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                Designed with safety-focused engineering and dependable systems
                to support confident everyday operation.
                </p>
            </div>

            {/* Feature 2 */}
            <div className="group border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A017] hover:shadow-xl">
                <div className="flex h-14 w-14 items-center justify-center bg-[#0B1F44] text-white transition-colors group-hover:bg-[#D4A017]">
                <Gauge size={28} strokeWidth={1.8} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#0B1F44]">
                Smooth Performance
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                Reliable technology designed to provide comfortable and efficient
                vertical mobility for everyday use.
                </p>
            </div>

            {/* Feature 3 */}
            <div className="group border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A017] hover:shadow-xl">
                <div className="flex h-14 w-14 items-center justify-center bg-[#0B1F44] text-white transition-colors group-hover:bg-[#D4A017]">
                <Wrench size={28} strokeWidth={1.8} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#0B1F44]">
                Reliable Support
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                Professional installation and ongoing support focused on
                maintaining dependable long-term performance.
                </p>
            </div>

            {/* Feature 4 */}
            <div className="group border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A017] hover:shadow-xl">
                <div className="flex h-14 w-14 items-center justify-center bg-[#0B1F44] text-white transition-colors group-hover:bg-[#D4A017]">
                <Sparkles size={28} strokeWidth={1.8} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#0B1F44]">
                Modern Design
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                Contemporary solutions designed to complement modern buildings
                while meeting practical mobility requirements.
                </p>
            </div>
            </div>
        </div>
        </section>

        {product.specifications && product.specifications.length > 0 && (
            <section className="bg-[#0B1F44] py-20 lg:py-28">
                <div className="container-custom">
                {/* Section Heading */}
                <div className="max-w-2xl">
                    <div className="flex items-center gap-3">
                    <span className="h-px w-12 bg-[#D4A017]" />

                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#9A6E08]">
                        Technical Details
                    </span>
                    </div>

                    <h2 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
                    Product Specifications
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-300">
                    Key technical specifications designed to help you understand
                    the performance and suitability of this elevator solution.
                    </p>
                </div>

                {/* Specifications Grid */}
                <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
                    {product.specifications.map((specification) => (
                    <div
                        key={specification.label}
                        className="bg-[#0B1F44] p-8 transition duration-300 hover:bg-white/5"
                    >
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A6E08]">
                        {specification.label}
                        </p>

                        <p className="mt-4 text-xl font-semibold leading-relaxed text-white">
                        {specification.value}
                        </p>
                    </div>
                    ))}
                </div>
                </div>
            </section>
        )}

        <section className="bg-white py-20 lg:py-28">
            <div className="container-custom">
                {/* Section Heading */}
                <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                    <div className="flex items-center gap-3">
                    <span className="h-px w-12 bg-[#D4A017]" />

                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#9A6E08]">
                        Explore More
                    </span>
                    </div>

                    <h2 className="mt-6 text-4xl font-bold leading-tight text-[#0B1F44] sm:text-5xl">
                    Related Elevator
                    <span className="block text-slate-500">
                        Solutions for Your Building.
                    </span>
                    </h2>
                </div>

                <Link
                    href="/products"
                    className="inline-flex w-fit items-center border border-slate-300 px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-[#0B1F44] transition hover:border-[#D4A017] hover:text-[#9A6E08]"
                >
                    View All Products
                </Link>
                </div>

                {/* Related Product Cards */}
                <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((relatedProduct) => (
                    <Link
                    key={relatedProduct.slug}
                    href={`/products/${relatedProduct.slug}`}
                    className="group block overflow-hidden border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                    {/* Image */}
                    <div className="relative h-64 overflow-hidden">
                        <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.title}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        />
                    </div>

                    {/* Content */}
                    <div className="p-7">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A6E08]">
                        Elevator Solutions
                        </span>

                        <h3 className="mt-3 text-2xl font-bold text-[#0B1F44]">
                        {relatedProduct.title}
                        </h3>

                        <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                        {relatedProduct.shortDescription}
                        </p>

                        <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-[#9A6E08]">
                        Explore Product
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                        </span>
                        </div>
                    </div>
                    </Link>
                ))}
                </div>
            </div>
        </section>
        {/* Product Enquiry CTA */}
        <section className="bg-[#0B1F44] py-20 md:py-24">
        <div className="container-custom">
            <div className="relative overflow-hidden border border-white/10 bg-white/[0.03] px-6 py-12 md:px-12 md:py-16 lg:px-16">
            
            {/* Decorative Element */}
            <div className="absolute -right-16 -top-16 h-48 w-48 border border-white/5 rounded-full" />
            <div className="absolute -bottom-20 -left-20 h-48 w-48 border border-white/5 rounded-full" />

            <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                
                {/* Content */}
                <div>
                <div className="mb-6 flex items-center gap-4">
                    <span className="h-px w-12 bg-[#D4A017]" />

                    <span className="text-xs font-bold tracking-[0.25em] text-[#9A6E08]">
                    GET IN TOUCH
                    </span>
                </div>

                <h2 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">
                    Looking for the Right{" "}
                    <span className="text-slate-300">
                    {product.title}?
                    </span>
                </h2>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                    Speak with our team to discuss your building requirements,
                    capacity needs and installation options. We&apos;ll help you
                    find the right elevator solution for your space.
                </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                
                <Link
                    href={`/contact?product=${encodeURIComponent(product.title)}`}
                    className="inline-flex min-w-[200px] items-center justify-center bg-[#D4A017] px-8 py-4 text-sm font-bold tracking-wider text-white transition hover:opacity-90"
                >
                    GET A QUOTE
                </Link>

                <Link
                    href="/contact"
                    className="inline-flex min-w-[200px] items-center justify-center border border-white/20 px-8 py-4 text-sm font-bold tracking-wider text-white transition hover:border-[#D4A017] hover:text-[#9A6E08]"
                >
                    CONTACT US
                </Link>

                </div>
            </div>
            </div>
        </div>
        </section>
    </main>
  );
}