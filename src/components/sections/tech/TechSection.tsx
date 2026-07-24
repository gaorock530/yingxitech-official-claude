"use client";

import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/effects/ScrollReveal";

export function TechSection() {
  const t = useTranslations("tech");

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(225,26,26,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(225,26,26,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-5xl">{t("title")}</h2>
            <p className="mx-auto max-w-2xl text-lg text-text-secondary">{t("subtitle")}</p>
          </div>
        </ScrollReveal>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {[0, 1, 2, 3].map((i) => (
              <ScrollReveal key={i} delay={i * 0.1} direction="left">
                <div className="flex items-start gap-4 rounded-xl border border-border-default bg-surface-mid p-5 transition-[border-color,transform] hover:border-border-hover hover:translate-x-1">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                    <span className="text-sm font-bold">0{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold">{t(`items.${i}.label`)}</h4>
                    <p className="text-sm text-text-secondary">{t(`items.${i}.value`)}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal direction="right" className="hidden lg:block">
            <div className="relative flex h-full items-center justify-center">
              <div className="relative h-80 w-80">
                <div className="orbit-ring absolute inset-0 rounded-full border border-brand-red/10
                  animate-orbit-ring-1" />
                <div className="orbit-ring absolute inset-[30px] rounded-full border border-brand-red/10
                  animate-orbit-ring-2" />
                <div className="orbit-ring absolute inset-[60px] rounded-full border border-brand-red/10
                  animate-orbit-ring-3" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-4 w-4 rounded-full bg-brand-red animate-orbit-pulse" />
                </div>
                <div className="absolute h-2 w-2 rounded-full bg-brand-red-light animate-orbit-dot-1"
                  style={{ top: "50%", left: "50%", marginLeft: "-4px", marginTop: "-4px" }} />
                <div className="absolute h-2 w-2 rounded-full bg-brand-red-light animate-orbit-dot-2"
                  style={{ top: "50%", left: "50%", marginLeft: "-4px", marginTop: "-4px" }} />
                <div className="absolute h-2 w-2 rounded-full bg-brand-red-light animate-orbit-dot-3"
                  style={{ top: "50%", left: "50%", marginLeft: "-4px", marginTop: "-4px" }} />
                <div className="absolute h-2 w-2 rounded-full bg-brand-red-light animate-orbit-dot-4"
                  style={{ top: "50%", left: "50%", marginLeft: "-4px", marginTop: "-4px" }} />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
