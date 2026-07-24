"use client";

import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
  return (
    <div
      className={`glass rounded-2xl p-6 md:p-8 transition-[color,background-color,border-color,transform] duration-300 ${hover ? "hover:-translate-y-1 hover:scale-[1.01] hover:border-border-hover" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
