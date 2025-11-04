import { Hero } from "@/components/landing/hero";
import { Stats } from "@/components/landing/stats";
import { Pillars } from "@/components/landing/pillars";
import { HowItWorks } from "@/components/landing/how-it-works";
import { FeaturedProducts } from "@/components/landing/featured-products";
import { Testimonials } from "@/components/landing/testimonials";
import { Cta } from "@/components/landing/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Pillars />
      <HowItWorks />
      <FeaturedProducts />
      <Testimonials />
      <Cta />
    </>
  );
}
