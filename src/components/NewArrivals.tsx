"use client";

import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function NewArrivals() {
  const newProducts = products.slice(6, 14);

  return (
    <section className="py-12 md:py-16 bg-[#FFFAF7]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#3D2B1F] text-center mb-2">
          New Arrivals
        </h2>
        <p className="text-gray-500 text-center mb-8 md:mb-12">
          The latest styles just added to our collection
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
