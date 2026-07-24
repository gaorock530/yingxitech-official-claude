import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { GlassCard } from "@/components/effects/GlassCard";

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <div className="pt-24">
      <section className="py-20 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <ScrollReveal>
            <h1 className="mb-6 text-4xl font-bold md:text-6xl">{t("title")}</h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <ScrollReveal direction="left">
              <GlassCard className="h-full">
                <h3 className="mb-3 text-sm font-semibold text-brand-red uppercase tracking-wider">{t("vision")}</h3>
                <p className="text-xl font-semibold">{t("visionText")}</p>
              </GlassCard>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <GlassCard className="h-full">
                <h3 className="mb-3 text-sm font-semibold text-brand-red uppercase tracking-wider">{t("mission")}</h3>
                <p className="text-xl font-semibold">{t("missionText")}</p>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <ScrollReveal>
            <h2 className="mb-6 text-3xl font-bold">{t("story")}</h2>
            <p className="text-lg text-text-secondary leading-relaxed">{t("storyText")}</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <ScrollReveal>
            <h2 className="mb-4 text-center text-3xl font-bold">{t("team")}</h2>
            <p className="mb-12 text-center text-text-secondary">{t("teamText")}</p>
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <GlassCard className="text-center">
                  <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-brand-red/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-brand-red">{t(`members.${i}.name`).charAt(0)}</span>
                  </div>
                  <h3 className="font-semibold">{t(`members.${i}.name`)}</h3>
                  <p className="mb-2 text-sm text-brand-red">{t(`members.${i}.role`)}</p>
                  <p className="text-sm text-text-secondary">{t(`members.${i}.bio`)}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
