import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { featuredProducts } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductsSection() {
  return (
    <section className="bg-slate-50 py-16 md:py-20 lg:py-24">
      <div className="container-custom mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-primary-red" />

              <p className="section-eyebrow text-primary-red">
                Our Products
              </p>
            </div>

            <h2 className="mt-6 text-3xl font-bold sm:text-4xl md:text-5xl leading-tight text-primary-blue">
              Elevator Solutions
              <br />

              <span className="text-slate-800">
                Built for Every Need.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Explore our range of modern elevator solutions designed for
              homes, residential buildings, commercial spaces, hospitals
              and industrial applications.
            </p>
          </div>

          {/* View All */}
          <Link
            href="/products"
            className="inline-flex items-center gap-3 self-start font-bold text-primary-red transition hover:gap-4 lg:self-auto"
          >
            View All Products
            <ArrowRight size={20} />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
}