"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-16 md:py-20 bg-[#FFF5F0]">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#3D2B1F] mb-3">
            Join Our VIP List
          </h2>
          <p className="text-gray-500 mb-8">
            Be the first to know about new arrivals, exclusive deals, and special offers.
            Get 10% off your first order!
          </p>
          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-[#C9A96E] font-semibold text-lg"
            >
              ✨ Welcome to the VIP family! Check your inbox for your discount code.
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3 border border-[#e0d0c6] rounded-full bg-white text-[#3D2B1F] placeholder-gray-400 focus:outline-none focus:border-[#C9A96E] transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-[#C9A96E] hover:bg-[#b8984f] text-white px-8 py-3 rounded-full font-semibold tracking-wider transition-colors duration-300 whitespace-nowrap"
              >
                SUBSCRIBE
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
