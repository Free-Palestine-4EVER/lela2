"use client";

import { products } from "@/data/products";
import ProductCard from "./ProductCard";
import Link from "next/link";

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.badge).slice(0, 8);

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#3D2B1F] text-center mb-2">
          Featured Products
        </h2>
        <p className="text-gray-500 text-center mb-8 md:mb-12">
          Our most popular styles handpicked for you
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-8 md:mt-12">
          <Link
            href="/shop"
            className="inline-block border-2 border-[#3D2B1F] text-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-white px-8 py-3 font-semibold tracking-wider transition-all duration-300"
          >
            VIEW ALL PRODUCTS
          </Link>
        </div>
      </div>
    </section>
  );
}
