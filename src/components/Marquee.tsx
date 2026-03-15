"use client";

import { motion } from "framer-motion";

export default function Marquee() {
  const words = [
    "PREMIUM QUALITY",
    "✦",
    "100% HUMAN HAIR",
    "✦",
    "HANDCRAFTED",
    "✦",
    "LUXURY WIGS",
    "✦",
    "SARAJEVO",
    "✦",
    "FREE SHIPPING",
    "✦",
    "PREMIUM QUALITY",
    "✦",
    "100% HUMAN HAIR",
    "✦",
    "HANDCRAFTED",
    "✦",
    "LUXURY WIGS",
    "✦",
  ];

  return (
    <section className="py-6 bg-[#FFFAF7] overflow-hidden border-y border-[#f0e0d6]">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1200] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {[...words, ...words].map((word, i) => (
          <span
            key={i}
            className="text-lg md:text-xl font-light tracking-[0.3em] text-[#C9A96E]/60 mx-4 md:mx-6"
          >
            {word}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
