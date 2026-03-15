"use client";

import { Suspense } from "react";
import ShopContent from "./ShopContent";

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FFFAF7] flex items-center justify-center">
        <div className="text-[#C9A96E] text-lg">Loading...</div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
