"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReputationTier { name: string; min: number }

export interface ReputationBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  points: number;
  /** Tiers, lowest first. Each is reached at its min points. */
  tiers?: readonly ReputationTier[];
}

const DEFAULT_TIERS: readonly ReputationTier[] = [{ name: "Newcomer", min: 0 }, { name: "Regular", min: 100 }, { name: "Trusted", min: 1000 }, { name: "Expert", min: 5000 }];
const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "")}k` : String(n));

/** A reputation badge that always writes the tier as a word. Higher tiers add pips, so rank reads by shape and text, not by colour. */
const ReputationBadge = React.forwardRef<HTMLSpanElement, ReputationBadgeProps>(({ points, tiers = DEFAULT_TIERS, className, ...props }, ref) => {
  let idx = 0;
  tiers.forEach((t, i) => { if (points >= t.min) idx = i; });
  const tier = tiers[idx]?.name ?? "";
  return (
    <span ref={ref} aria-label={`${tier}, ${points} reputation`} className={cn("inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-0.5 text-xs text-foreground", className)} {...props}>
      <span aria-hidden className="flex gap-0.5">{tiers.map((_, i) => <span key={i} className={cn("h-2 w-1.5 rounded-[2px]", i <= idx ? "bg-foreground" : "border border-border")} />)}</span>
      <span className="font-semibold">{tier}</span>
      <span className="tabular-nums text-muted-foreground">{fmt(points)}</span>
    </span>
  );
});
ReputationBadge.displayName = "ReputationBadge";

export { ReputationBadge };
