import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Link } from "@/components/ui/Link";

export function ContactCTA() {
  const t = useTranslations("contact");
  const tCommon = useTranslations("common");

  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-t from-brand-red/[0.03] to-transparent" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(225,26,26,0.05) 0%, rgba(225,26,26,0.02) 30%, transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <ScrollReveal>
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">{t("title")}</h2>
          <p className="mb-10 text-lg text-text-secondary">{t("subtitle")}</p>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center rounded-full bg-brand-red px-10 text-sm font-semibold text-white transition-all hover:bg-brand-red-light hover:shadow-red-glow"
          >
            {tCommon("contactUs")}
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
