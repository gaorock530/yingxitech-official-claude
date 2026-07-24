"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { useTransition } from "react";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const switchLocale = () => {
    const nextLocale = locale === "zh" ? "en" : "zh";
    const newPathname = pathname.replace(`/${locale}`, `/${nextLocale}`);
    startTransition(() => {
      router.push(newPathname);
    });
  };

  return (
    <button
      onClick={switchLocale}
      disabled={isPending}
      className="rounded-full px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:text-brand-red hover:bg-brand-red/10 disabled:opacity-50"
    >
      {locale === "zh" ? "EN" : "中文"}
    </button>
  );
}
