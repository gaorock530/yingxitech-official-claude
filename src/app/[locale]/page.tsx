import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { CapabilitiesSection } from "@/components/sections/capabilities/CapabilitiesSection";

const ProductsSection = dynamic(() => import("@/components/sections/products/ProductsSection").then(m => ({ default: m.ProductsSection })));
const TechSection = dynamic(() => import("@/components/sections/tech/TechSection").then(m => ({ default: m.TechSection })));
const NewsPreviewSection = dynamic(() => import("@/components/sections/news/NewsPreviewSection").then(m => ({ default: m.NewsPreviewSection })));
const ContactCTA = dynamic(() => import("@/components/sections/contact/ContactCTA").then(m => ({ default: m.ContactCTA })));

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CapabilitiesSection />
      <ProductsSection />
      <TechSection />
      <NewsPreviewSection />
      <ContactCTA />
    </>
  );
}
