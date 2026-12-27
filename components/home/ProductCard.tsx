import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden border border-[#E6E8EB] bg-white shadow-[0_8px_28px_rgba(11,31,68,0.07)] transition duration-300 hover:-translate-y-2 hover:border-[#D4A017]/60 hover:shadow-[0_18px_42px_rgba(11,31,68,0.14)]">
      <div className="relative h-[250px] overflow-hidden bg-[#0B1F44]">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07162F]/65 via-transparent to-transparent" />
        <span className="absolute bottom-5 left-5 border border-[#D4A017]/70 bg-[#0B1F44]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F3D47B]">
          Lift Solutions
        </span>
      </div>

      <div className="border-t-[3px] border-[#D4A017] p-7">
        <h3 className="text-xl font-extrabold tracking-tight text-[#0B1F44]">
          {product.title}
        </h3>
        <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#596273]">
          {product.shortDescription}
        </p>
        <Link
          href={product.href ?? `/products/${product.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#9A6E08] transition hover:gap-3 hover:text-[#0B1F44]"
        >
          Explore Solution
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}
