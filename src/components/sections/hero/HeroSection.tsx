"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/components/ui/Link";
import { useEffect, useRef } from "react";

export function HeroSection() {
  const t = useTranslations("hero");
  const tCommon = useTranslations("common");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Canvas particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animId: number;
    let running = false;
    let w = 0;
    let h = 0;
    let gridCanvas: HTMLCanvasElement | null = null;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      prerenderGrid();
    };

    const prerenderGrid = () => {
      gridCanvas = document.createElement("canvas");
      gridCanvas.width = w;
      gridCanvas.height = h;
      const gCtx = gridCanvas.getContext("2d");
      if (!gCtx) return;
      gCtx.strokeStyle = "rgba(225, 26, 26, 0.04)";
      gCtx.lineWidth = 0.5;
      const gridSize = 80;
      for (let x = 0; x < w; x += gridSize) {
        gCtx.beginPath(); gCtx.moveTo(x, 0); gCtx.lineTo(x, h); gCtx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        gCtx.beginPath(); gCtx.moveTo(0, y); gCtx.lineTo(w, y); gCtx.stroke();
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      animId = requestAnimationFrame(animate);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(animId);
    };

    const observer = new IntersectionObserver(
      ([entry]) => { entry.isIntersecting ? start() : stop(); },
      { threshold: 0 }
    );
    observer.observe(canvas);

    const handleVisibility = () => { document.hidden ? stop() : start(); };
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number; life: number }[] = [];

    const createParticle = () => {
      if (particles.length > 50) return;
      particles.push({
        x: Math.random() * w, y: h + 10,
        vx: (Math.random() - 0.5) * 1.5, vy: -(Math.random() * 2 + 0.5),
        size: Math.random() * 2 + 0.5, alpha: Math.random() * 0.4 + 0.1,
        life: Math.random() * 300 + 200,
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      if (gridCanvas) ctx.drawImage(gridCanvas, 0, 0);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.life--;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(225, 26, 26, ${p.alpha * (p.life / 500)})`;
        ctx.fill();
        if (p.life <= 0 || p.y < -20) particles.splice(i, 1);
      }
      if (Math.random() < 0.3) createParticle();
      animId = requestAnimationFrame(animate);
    };
    start();
    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-surface-darkest via-transparent to-surface-darkest" />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(225,26,26,0.06) 0%, rgba(225,26,26,0.02) 30%, transparent 60%)" }}
      />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <div className="animate-hero-content">
          <p className="mb-4 inline-block rounded-full border border-border-default px-4 py-1.5 text-xs font-medium text-text-secondary animate-hero-badge">
            AI Agent · {t("badge")}
          </p>
          <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            <span className="text-text-primary">{t("title")}</span><br />
            <span className="gradient-text neon-text">{t("titleHighlight")}</span>
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg text-text-secondary md:text-xl">{t("subtitle")}</p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/products" className="inline-flex h-12 items-center rounded-full bg-brand-red px-8 text-sm font-semibold text-white transition-[background-color,box-shadow] hover:bg-brand-red-light hover:shadow-red-glow">
              {t("cta")}
            </Link>
            <Link href="/about" className="inline-flex h-12 items-center rounded-full border border-border-default px-8 text-sm font-medium text-text-secondary transition-[border-color,color] hover:border-border-hover hover:text-text-primary">
              {t("ctaSecondary")}
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-scroll-indicator">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-text-muted">{tCommon("scrollDown")}</span>
          <div className="h-8 w-0.5 rounded-full bg-gradient-to-b from-brand-red to-transparent" />
        </div>
      </div>
    </section>
  );
}
