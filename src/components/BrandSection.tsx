"use client";

import { motion } from "framer-motion";

export default function BrandSection() {
  return (
    <section className="bg-[#3D2B1F] py-20 md:py-28 relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 35px,
              rgba(255,255,255,0.1) 35px,
              rgba(255,255,255,0.1) 36px
            )`,
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-[0.4em] text-white/10 mb-6">
            EYNNA
          </h2>
          <div className="w-20 h-[1px] bg-[#C9A96E] mx-auto mb-6" />
          <p className="text-[#C9A96E] text-sm md:text-base tracking-[0.5em] uppercase">
            Premium Hair • Sarajevo
          </p>
        </motion.div>
      </div>
    </section>
  );
}
