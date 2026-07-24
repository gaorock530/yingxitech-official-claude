"use client";

import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { GlassCard } from "@/components/effects/GlassCard";
import { useState } from "react";

export default function ContactPage() {
  const t = useTranslations("contact");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ScrollReveal>
                <GlassCard className="p-8">
                  {submitted ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                        <svg className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                      </div>
                      <h3 className="mb-2 text-xl font-semibold">{t("form.success")}</h3>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-sm font-medium text-text-secondary">{t("form.name")}</label>
                          <input type="text" required placeholder={t("form.placeholder.name")}
                            className="w-full rounded-xl border border-border-default bg-surface-dark px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-border-glow focus:ring-1 focus:ring-brand-red/20" />
                        </div>
                        <div>
                          <label className="mb-2 block text-sm font-medium text-text-secondary">{t("form.email")}</label>
                          <input type="email" required placeholder={t("form.placeholder.email")}
                            className="w-full rounded-xl border border-border-default bg-surface-dark px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-border-glow focus:ring-1 focus:ring-brand-red/20" />
                        </div>
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-medium text-text-secondary">{t("form.company")}</label>
                        <input type="text" placeholder={t("form.placeholder.company")}
                          className="w-full rounded-xl border border-border-default bg-surface-dark px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-border-glow focus:ring-1 focus:ring-brand-red/20" />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-medium text-text-secondary">{t("form.message")}</label>
                        <textarea required rows={5} placeholder={t("form.placeholder.message")}
                          className="w-full rounded-xl border border-border-default bg-surface-dark px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-all focus:border-border-glow focus:ring-1 focus:ring-brand-red/20 resize-none" />
                      </div>
                      <button type="submit"
                        className="inline-flex h-12 items-center rounded-full bg-brand-red px-8 text-sm font-semibold text-white transition-all hover:bg-brand-red-light hover:shadow-red-glow">
                        {t("form.submit")}
                      </button>
                    </form>
                  )}
                </GlassCard>
              </ScrollReveal>
            </div>

            <div className="space-y-6">
              {[
                { i: 0, title: "info.address", text: t("info.addressText") },
                { i: 1, title: "info.email", text: "contact@yingxitech.com" },
                { i: 2, title: "careers", text: "hr@yingxitech.com" },
              ].map(({ i, title, text }) => (
                <ScrollReveal key={i} direction="left" delay={i * 0.1}>
                  <GlassCard>
                    <h3 className="mb-4 font-semibold">{t(title)}</h3>
                    <p className="text-sm text-text-secondary">{text}</p>
                  </GlassCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
