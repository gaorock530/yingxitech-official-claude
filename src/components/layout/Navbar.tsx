"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { Link } from "@/components/ui/Link";
import { LocaleSwitcher } from "@/components/ui/LocaleSwitcher";
import Image from "next/image";

const navLinks = ["home", "about", "products", "agent", "news", "contact"] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver — zero JS during scroll
  const handleScroll = useCallback(([entry]: IntersectionObserverEntry[]) => {
    setScrolled(!entry.isIntersecting);
  }, []);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(handleScroll, {
      rootMargin: "-20px 0px 0px 0px",
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleScroll]);

  const openMenu = () => {
    setMenuVisible(true);
    setMobileOpen(true);
    setClosing(false);
  };

  const closeMenu = () => {
    setMobileOpen(false);
    setClosing(true);
    setTimeout(() => {
      setMenuVisible(false);
      setClosing(false);
    }, 200);
  };

  const pathWithoutLocale = pathname.replace(/^\/(zh|en)/, "") || "/";

  return (
    <>
      {/* Sentinel: IntersectionObserver target, zero JS during scroll */}
      <div ref={sentinelRef} className="absolute top-0 h-px w-px pointer-events-none" aria-hidden="true" />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color] duration-500 animate-navbar-in ${
          scrolled ? "bg-surface-darkest/90" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="group flex items-center gap-3">
            <Image
              src="/favicon-32x32.png"
              alt="Yingxi Tech"
              className="h-8 w-8 rounded"
              width={32}
              height={32}
              priority
            />
            <span className="text-lg font-bold tracking-tight transition-colors group-hover:text-brand-red">
              影袭网络
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((key) => {
              const href = `/${key === "home" ? "" : key}`;
              const isActive =
                key === "home"
                  ? pathWithoutLocale === "/"
                  : pathWithoutLocale.startsWith(`/${key}`);

              return (
                <Link
                  key={key}
                  href={href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand-red"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {t(key)}
                  {isActive && (
                    <span className="absolute inset-0 -z-10 rounded-full bg-brand-red/10" />
                  )}
                </Link>
              );
            })}
            <div className="ml-2 border-l border-border-default pl-2">
              <LocaleSwitcher />
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <LocaleSwitcher />
            <button
              onClick={() => mobileOpen ? closeMenu() : openMenu()}
              className="glass rounded-lg p-2"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <div className="flex h-5 w-5 flex-col items-center justify-center gap-1">
                <span
                  className={`block h-0.5 w-5 rounded bg-text-primary transition-transform duration-200 ${
                    mobileOpen ? "translate-y-[3px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 rounded bg-text-primary transition-opacity duration-200 ${
                    mobileOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 rounded bg-text-primary transition-transform duration-200 ${
                    mobileOpen ? "-translate-y-[3px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>
      </header>

      {menuVisible && (
        <div
          className={`fixed inset-0 z-40 flex flex-col bg-surface-darkest pt-24 ${
            closing ? "animate-mobile-menu-out" : "animate-mobile-menu-in"
          }`}
        >
          <nav className="flex flex-col items-center gap-4 p-6">
            {navLinks.map((key, i) => {
              const href = `/${key === "home" ? "" : key}`;
              return (
                <Link
                  key={key}
                  href={href}
                  onClick={closeMenu}
                  className="mobile-nav-item text-2xl font-medium text-text-secondary hover:text-brand-red transition-colors"
                  style={{
                    animation: closing ? undefined : `mobile-nav-item-in 0.3s ease-out ${0.04 * i}s both`,
                  }}
                >
                  {t(key)}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
