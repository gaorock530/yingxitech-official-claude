import { useTranslations, useLocale } from "next-intl";
import { ScrollReveal } from "@/components/effects/ScrollReveal";

const newsArticles = [
  {
    zh: { title: "影袭网络发布Agent开发平台2.0", date: "2026-06-15", tag: "产品发布", summary: "全新升级的Agent开发平台带来可视化编排、多模型路由和自动化部署能力，显著降低企业AI应用开发门槛。" },
    en: { title: "Yingxi Tech Launches Agent Dev Platform 2.0", date: "2026-06-15", tag: "Product", summary: "The upgraded Agent dev platform brings visual orchestration, multi-model routing, and automated deployment." },
  },
  {
    zh: { title: "多Agent协作系统通过企业级压力测试", date: "2026-05-20", tag: "技术突破", summary: "我们的多Agent协作引擎在模拟万级并发场景下表现优异，任务完成率达99.97%。" },
    en: { title: "Multi-Agent System Passes Enterprise Stress Test", date: "2026-05-20", tag: "Tech", summary: "Our multi-agent engine performed excellently under 10K+ concurrent scenarios with 99.97% completion rate." },
  },
  {
    zh: { title: "影袭网络与某头部物业集团达成战略合作", date: "2026-04-08", tag: "合作动态", summary: "双方将在智慧物业管理领域展开深度合作，以AI Agent技术赋能社区运营与服务智能化。" },
    en: { title: "Yingxi Tech Partners with Leading Property Group", date: "2026-04-08", tag: "Partnership", summary: "The two parties will collaborate in smart property management with AI Agent technology." },
  },
  {
    zh: { title: "PDF扫描APP月活突破100万", date: "2026-03-12", tag: "里程碑", summary: "AI驱动的PDF文档扫描工具获得用户广泛认可，OCR识别准确率达99.2%。" },
    en: { title: "PDF Scanner App Surpasses 1M MAU", date: "2026-03-12", tag: "Milestone", summary: "The AI-powered PDF scanner has gained widespread recognition with 99.2% OCR accuracy." },
  },
];

export default function NewsPage() {
  const t = useTranslations("news");
  const locale = useLocale();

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
        <div className="mx-auto max-w-3xl px-6">
          <div className="space-y-8">
            {newsArticles.map((article, i) => {
              const content = locale === "zh" ? article.zh : article.en;
              return (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <article className="group rounded-2xl border border-border-default bg-surface-mid p-8 transition-all hover:border-border-hover">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="rounded-full bg-brand-red/10 px-3 py-1 text-xs font-medium text-brand-red">{content.tag}</span>
                      <span className="text-sm text-text-muted">{content.date}</span>
                    </div>
                    <h3 className="mb-3 text-xl font-semibold group-hover:text-brand-red transition-colors">{content.title}</h3>
                    <p className="text-text-secondary leading-relaxed">{content.summary}</p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
