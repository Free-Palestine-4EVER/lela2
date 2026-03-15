"use client";

import { motion } from "framer-motion";

export default function AnnouncementBar() {
  const text =
    "🎉 FREE SHIPPING on orders over €150  |  💳 Buy Now, Pay Later Available  |  🌟 New Collection Just Dropped  |  ✨ Use code EYNNA10 for 10% off  |  ";

  return (
    <div className="bg-[#3D2B1F] text-white py-2 overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <span className="text-xs tracking-wider mx-4">{text}</span>
        <span className="text-xs tracking-wider mx-4">{text}</span>
        <span className="text-xs tracking-wider mx-4">{text}</span>
        <span className="text-xs tracking-wider mx-4">{text}</span>
      </motion.div>
    </div>
  );
}
