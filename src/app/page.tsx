import HeroCarousel from "@/components/HeroCarousel";
import TrustBadges from "@/components/TrustBadges";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import Marquee from "@/components/Marquee";
import NewArrivals from "@/components/NewArrivals";
import EmailSignup from "@/components/EmailSignup";
import BrandSection from "@/components/BrandSection";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <TrustBadges />
      <CategoryGrid />
      <FeaturedProducts />
      <Marquee />
      <NewArrivals />
      <EmailSignup />
      <BrandSection />
    </>
  );
}
