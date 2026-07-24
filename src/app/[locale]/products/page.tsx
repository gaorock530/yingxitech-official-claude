import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { ProductsSection as ProductsGrid } from "@/components/sections/products/ProductsSection";

export default function ProductsPage() {
  const t = useTranslations("products");

  return (
    <div className="pt-24">
      <section className="py-20 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <ScrollReveal>
            <h1 className="mb-6 text-4xl font-bold md:text-6xl">{t("title")}</h1>
            <p className="text-lg text-text-secondary">{t("subtitle")}</p>
          </ScrollReveal>
        </div>
      </section>
      <ProductsGrid />
    </div>
  );
}
