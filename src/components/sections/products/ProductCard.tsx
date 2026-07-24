"use client";

interface ProductCardProps {
  title: string;
  description: string;
  gradient: string;
  isComingSoon?: boolean;
  comingSoonLabel?: string;
  index: number;
}

export function ProductCard({
  title, description, gradient, isComingSoon, comingSoonLabel, index,
}: ProductCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border-default bg-surface-mid p-6 md:p-8 transition-[border-color,transform] duration-300 hover:-translate-y-1.5 hover:border-border-hover">
      <div
        className={`absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br ${gradient} opacity-20 transition-transform duration-500 group-hover:scale-150`}
      />
      <div className="mb-4 text-4xl font-bold text-white/5">
        {(index + 1).toString().padStart(2, "0")}
      </div>
      <div className="relative">
        <h3 className="mb-3 text-lg font-semibold transition-colors duration-300 group-hover:text-brand-red">
          {title}
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
      </div>
      {isComingSoon && (
        <span className="relative mt-4 inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400">
          {comingSoonLabel}
        </span>
      )}
    </div>
  );
}
