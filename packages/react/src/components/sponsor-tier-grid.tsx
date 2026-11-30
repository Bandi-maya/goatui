"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Sponsor { id: string; name: string; logoSrc?: string; href?: string }
export interface SponsorTier { id: string; name: string; sponsors: readonly Sponsor[] }
export interface SponsorTierGridProps {
  tiers: readonly SponsorTier[];
  className?: string;
}

/** Sponsors grouped by tier. Higher tiers (earlier in the list) get larger tiles; logos fall back to the name. */
function SponsorTierGrid({ tiers, className }: SponsorTierGridProps) {
  return (
    <div className={cn("w-full space-y-5 text-card-foreground", className)}>
      {tiers.map((t, i) => (
        <section key={t.id} aria-label={`${t.name} sponsors`}>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t.name}</h3>
          <ul className={cn("grid gap-2", i === 0 ? "grid-cols-1 sm:grid-cols-2" : i === 1 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-3 sm:grid-cols-4")}>
            {t.sponsors.map((s) => {
              const inner = s.logoSrc ? <img src={s.logoSrc} alt={s.name} className="max-h-full max-w-full object-contain" /> : <span className="text-sm font-medium text-foreground">{s.name}</span>;
              const cls = cn("flex items-center justify-center rounded-xl border border-border bg-card p-3", i === 0 ? "h-24" : i === 1 ? "h-16" : "h-12");
              return <li key={s.id}>{s.href ? <a href={s.href} aria-label={s.name} className={cn(cls, "transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>{inner}</a> : <div className={cls}>{inner}</div>}</li>;
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

export { SponsorTierGrid };
