import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Link } from "@/components/ui/Link";
import { ProductCard } from "./ProductCard";

const productKeys = ["media", "pdf", "property", "education", "web3"] as const;

const productColors = [
  "from-red-500/20 to-orange-500/10",
  "from-blue-500/20 to-cyan-500/10",
  "from-green-500/20 to-emerald-500/10",
  "from-purple-500/20 to-pink-500/10",
  "from-yellow-500/20 to-amber-500/10",
];

export function ProductsSection() {
  const t = useTranslations("products");
  const tCommon = useTranslations("common");

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-5xl">{t("title")}</h2>
            <p className="mx-auto max-w-2xl text-lg text-text-secondary">{t("subtitle")}</p>
          </div>
        </ScrollReveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {productKeys.map((key, i) => (
            <ScrollReveal key={key} delay={i * 0.1}>
              <ProductCard
                title={t(`${key}.title`)}
                description={t(`${key}.desc`)}
                gradient={productColors[i]}
                isComingSoon={key === "education" || key === "web3"}
                comingSoonLabel={t("comingSoon")}
                index={i}
              />
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal delay={0.4}>
          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-red hover:text-brand-red-light transition-colors"
            >
              {tCommon("learnMore")}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
