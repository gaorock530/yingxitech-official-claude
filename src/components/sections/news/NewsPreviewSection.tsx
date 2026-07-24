import { useTranslations, useLocale } from "next-intl";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import { Link } from "@/components/ui/Link";

const newsArticles = [
  {
    zh: { title: "影袭网络发布Agent开发平台2.0", date: "2026-06-15", tag: "产品发布" },
    en: { title: "Yingxi Tech Launches Agent Dev Platform 2.0", date: "2026-06-15", tag: "Product" },
  },
  {
    zh: { title: "多Agent协作系统通过企业级压力测试", date: "2026-05-20", tag: "技术突破" },
    en: { title: "Multi-Agent System Passes Enterprise Stress Test", date: "2026-05-20", tag: "Tech" },
  },
  {
    zh: { title: "影袭网络与某头部物业集团达成战略合作", date: "2026-04-08", tag: "合作动态" },
    en: { title: "Yingxi Tech Partners with Leading Property Group", date: "2026-04-08", tag: "Partnership" },
  },
];

export function NewsPreviewSection() {
  const t = useTranslations("news");
  const locale = useLocale();

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-5xl">{t("title")}</h2>
            <p className="mx-auto max-w-2xl text-lg text-text-secondary">{t("subtitle")}</p>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {newsArticles.map((article, i) => {
            const content = locale === "zh" ? article.zh : article.en;
            return (
              <ScrollReveal key={i} delay={i * 0.1}>
                <Link
                  href="/news"
                  className="group block rounded-2xl border border-border-default bg-surface-mid p-6 transition-all duration-300 hover:border-border-hover hover:bg-surface-light"
                >
                  <div className="mb-4 flex items-center gap-2">
                    <span className="rounded-full bg-brand-red/10 px-2.5 py-0.5 text-xs font-medium text-brand-red">
                      {content.tag}
                    </span>
                    <span className="text-xs text-text-muted">{content.date}</span>
                  </div>
                  <h3 className="mb-3 text-base font-semibold group-hover:text-brand-red transition-colors">
                    {content.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-sm text-text-muted group-hover:text-brand-red transition-colors">
                    {t("readMore")}
                    <svg className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
