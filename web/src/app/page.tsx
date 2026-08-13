import { Hero } from "@/components/home/Hero";
import { NeedsGrid } from "@/components/home/NeedsGrid";
import { WhyDeAgro } from "@/components/home/WhyDeAgro";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { BrandsSection } from "@/components/home/BrandsSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { TrustSection } from "@/components/home/TrustSection";
import { FinalCta } from "@/components/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <NeedsGrid />
      <WhyDeAgro />
      <CategoriesSection />
      <BrandsSection />
      <HowItWorks />
      <FeaturedProducts />
      <TrustSection />
      <FinalCta />
    </>
  );
}
