"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/products";

export default function CategoryGrid() {
  return (
    <section className="py-12 md:py-16 bg-[#FFFAF7]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#3D2B1F] text-center mb-2">
          Shop by Category
        </h2>
        <p className="text-gray-500 text-center mb-8 md:mb-12">
          Find your perfect style
        </p>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="flex flex-col items-center group"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-3 border-[#C9A96E]/30 group-hover:border-[#C9A96E] transition-all duration-300 mb-3 relative">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#3D2B1F] text-center group-hover:text-[#C9A96E] transition-colors">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
