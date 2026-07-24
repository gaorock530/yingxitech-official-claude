import { useTranslations } from "next-intl";
import { Link } from "@/components/ui/Link";
import Image from "next/image";

export function Footer() {
  const t = useTranslations();

  const footerLinks = [
    {
      title: t("nav.products"),
      links: [
        { label: t("products.media.title"), href: "/products" },
        { label: t("products.pdf.title"), href: "/products" },
        { label: t("products.property.title"), href: "/products" },
        { label: t("products.education.title"), href: "/products" },
      ],
    },
    {
      title: t("nav.agent"),
      links: [
        { label: t("capabilities.agentPlatform.title"), href: "/agent" },
        { label: t("capabilities.verticalAgent.title"), href: "/agent" },
        { label: t("capabilities.multiAgent.title"), href: "/agent" },
        { label: t("capabilities.infrastructure.title"), href: "/agent" },
      ],
    },
    {
      title: t("nav.contact"),
      links: [
        { label: t("contact.title"), href: "/contact" },
        { label: t("contact.careers"), href: "/contact" },
        { label: t("news.title"), href: "/news" },
        { label: t("nav.about"), href: "/about" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border-default bg-surface-darkest">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/favicon-32x32.png"
                alt="Yingxi Tech"
                width={32}
                height={32}
                className="h-8 w-8 rounded"
                loading="lazy"
              />
              <span className="text-lg font-bold">影袭网络</span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              {t("hero.subtitle")}
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="mb-4 text-sm font-semibold text-text-primary">
                {group.title}
              </h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-brand-red"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-default pt-8 md:flex-row">
          <p className="text-xs text-text-muted">{t("footer.copyright")}</p>
          <div className="flex gap-6 text-xs text-text-muted">
            <span>{t("footer.icp")}: 豫ICP备18021827号</span>
            <Link href="/privacy" className="hover:text-text-secondary transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className="hover:text-text-secondary transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
