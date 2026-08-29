import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-[260px] overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Dark image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-blue-dark/50 via-transparent to-transparent" />

        {/* Product number accent */}
        <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-md bg-primary-red text-sm font-extrabold text-white shadow-lg">
          {String(
            [
              "passenger-elevators",
              "home-elevators",
              "hospital-elevators",
              "goods-elevators",
              "mrl-elevators",
              "hydraulic-elevators",
            ].indexOf(product.slug) + 1
          ).padStart(2, "0")}
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        <h3 className="text-xl font-extrabold text-primary-blue">
          {product.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          {product.shortDescription}
        </p>

        <Link
          href={`/products/${product.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary-red transition hover:gap-3"
        >
          Explore Solution
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </article>
  );
}