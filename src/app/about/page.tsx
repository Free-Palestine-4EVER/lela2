"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFFAF7]">
      {/* Hero */}
      <div className="bg-[#3D2B1F] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            From Sarajevo with love — bringing premium hair to every woman who deserves to feel beautiful
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="/images/hero-1.jpg"
                alt="Eynna Hair story"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-[#3D2B1F] mb-6">
              Beauty Without Boundaries
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Eynna Hair was born from a simple belief: every woman deserves access to premium, 
                ethically sourced human hair products that make her feel confident and beautiful. 
                Founded in Sarajevo, our brand bridges the gap between luxury and accessibility.
              </p>
              <p>
                What started as a passion project has grown into Bosnia&apos;s most trusted destination 
                for premium wigs, hair extensions, and toppers. We work directly with ethical suppliers 
                to ensure every strand meets our exacting standards for quality, texture, and longevity.
              </p>
              <p>
                Our team of hair specialists personally inspects every product, because we believe 
                the right hair can transform not just your look, but your confidence. Whether you&apos;re 
                dealing with hair loss, love experimenting with styles, or simply want the convenience 
                of a perfect hair day every day — Eynna Hair is here for you.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-[#3D2B1F] mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "💎",
                title: "Premium Quality",
                desc: "Only 100% virgin human hair, sourced ethically and processed with care. No synthetic fibers, no compromises.",
              },
              {
                icon: "🤝",
                title: "Customer First",
                desc: "From personalized consultations to hassle-free returns, your satisfaction is our priority. We're here for you every step of the way.",
              },
              {
                icon: "🌍",
                title: "Ethical Sourcing",
                desc: "We partner with responsible suppliers who ensure fair compensation and sustainable practices throughout the supply chain.",
              },
            ].map((value) => (
              <div key={value.title} className="bg-white p-8 rounded-lg shadow-sm">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-[#3D2B1F] mb-3">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <div className="bg-[#3D2B1F] rounded-lg p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "5000+", label: "Happy Customers" },
              { number: "100%", label: "Human Hair" },
              { number: "30", label: "Day Returns" },
              { number: "4.8★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold text-[#C9A96E] mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
