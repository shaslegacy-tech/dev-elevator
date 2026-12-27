import type { MetadataRoute } from "next";
import { featuredProducts } from "@/data/products";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://develevator.vercel.app"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/projects",
    "/maintenance",
    "/spares-components",
    "/contact",
  ];

  const productRoutes = featuredProducts.map(
    (product) => `/products/${product.slug}`
  );

  return [...staticRoutes, ...productRoutes].map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1
        : route === "/contact" || route === "/products"
          ? 0.9
          : route.startsWith("/products/")
            ? 0.8
            : 0.7,
  }));
}