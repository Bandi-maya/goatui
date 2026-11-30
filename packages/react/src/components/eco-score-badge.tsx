"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EcoTier { name: string; /** Lowest score in this tier. */ min: number }
export const DEFAULT_ECO_TIERS: readonly EcoTier[] = [{ name: "Seedling", min: 0 }, { name: "Sprout", min: 25 }, { name: "Grove", min: 50 }, { name: "Forest", min: 80 }];

export interface EcoScoreBadgeProps {
  /** 0 to 100. */
  score: number;
  tiers?: readonly EcoTier[];
  className?: string;
}

/** Score with a named tier and how many points to the next one. */
function EcoScoreBadge({ score, tiers = DEFAULT_ECO_TIERS, className }: EcoScoreBadgeProps) {
  const s = Math.max(0, Math.min(100, Math.round(score)));
  const sorted = [...tiers].sort((a, b) => a.min - b.min);
  const idx = sorted.reduce((a, t, i) => (s >= t.min ? i : a), 0);
  const next = sorted[idx + 1];
  return (
    <div role="group" aria-label={`Eco score ${s}, tier ${sorted[idx].name}`} className={cn("inline-flex items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-success text-lg font-semibold tabular-nums text-foreground">{s}</span>
      <span><span className="block text-sm font-semibold text-foreground">{sorted[idx].name}</span><span className="block text-xs text-muted-foreground">{next ? `${next.min - s} point${next.min - s === 1 ? "" : "s"} to ${next.name}` : "Top tier"}</span></span>
    </div>
  );
}

export { EcoScoreBadge };
