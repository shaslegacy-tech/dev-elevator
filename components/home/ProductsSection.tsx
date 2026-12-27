import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProducts } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductsSection() {
  return (
    <section className="bg-[#F7F8FA] py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-[#D4A017]" />
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A6E08]">Our Products</p>
            </div>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1F44] sm:text-4xl md:text-5xl">
              Elevator Solutions{" "}
              <span className="text-[#9A6E08]">Built for Every Need.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#596273] sm:text-base sm:leading-8">
              Explore lift solutions for homes, residential buildings, commercial spaces, hospitals and goods movement requirements.
            </p>
          </div>
          <Link href="/products" className="inline-flex min-h-11 items-center gap-2 self-start rounded-md border border-[#0B1F44]/15 bg-white px-5 text-sm font-extrabold text-[#0B1F44] shadow-sm transition hover:border-[#D4A017] hover:bg-[#0B1F44] hover:text-white lg:self-auto">
            View All Products <ArrowRight size={17} />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </div>
    </section>
  );
}
