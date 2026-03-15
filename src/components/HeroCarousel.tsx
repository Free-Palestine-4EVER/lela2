"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  {
    image: "/images/hero-1.jpg",
    title: "Premium Human Hair Wigs",
    subtitle: "Discover your perfect look with our luxury collection",
    cta: "Shop Now",
    link: "/shop",
  },
  {
    image: "/images/hero-2.jpg",
    title: "New Arrivals",
    subtitle: "Lace front wigs starting from €129",
    cta: "Explore Collection",
    link: "/shop?category=lace-front",
  },
  {
    image: "/images/hero-3.jpg",
    title: "Hair Extensions",
    subtitle: "Clip-in, tape-in, and more — transform your look instantly",
    cta: "Shop Extensions",
    link: "/shop?category=extensions",
  },
];

export default function HeroCarousel() {
  return (
    <section className="relative">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        effect="fade"
        loop
        className="hero-swiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px]">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-lg">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                      {slide.title}
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 md:mb-8">
                      {slide.subtitle}
                    </p>
                    <Link
                      href={slide.link}
                      className="inline-block bg-[#C9A96E] hover:bg-[#b8984f] text-white px-8 py-3 md:px-10 md:py-4 text-sm md:text-base font-semibold tracking-wider transition-all duration-300 hover:shadow-lg"
                    >
                      {slide.cta}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
