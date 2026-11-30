"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline, TrendBadge } from "../lib/stat-shared";

export interface StatsChartCard {
  label: string;
  value: React.ReactNode;
  trend?: string;
  trendType?: "positive" | "negative" | "neutral";
  data?: { value: number }[];
  /** Accessible description of the sparkline trend. */
  sparkLabel?: string;
}

export interface StatsChartSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: React.ReactNode;
  cards?: StatsChartCard[];
}

/** Migration of gallery stats-chart-1 (goat-blocks): stat cards with trend badge and sparkline. Chart.js canvas replaced with the package Sparkline (SVG); green/red palette converted to success/destructive tokens. */
export const StatsChartSection = React.forwardRef<HTMLElement, StatsChartSectionProps>(function StatsChartSection(
  { className, title, cards = [], ...props }, ref
) {
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {title && <h2 className="mb-8 text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((c) => (
            <article key={c.label} className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card p-6 text-card-foreground">
              <div className="min-w-0">
                <strong className="block text-sm font-medium text-muted-foreground">{c.label}</strong>
                <p className="mt-1 text-2xl font-medium tabular-nums text-foreground">{c.value}</p>
                {c.trend && (
                  <div className="mt-2">
                    <TrendBadge trend={c.trend} trendType={c.trendType} className="border-0" />
                  </div>
                )}
              </div>
              {c.data && c.data.length > 0 && (
                <div role="img" aria-label={c.sparkLabel ?? `${c.label} trend`} className={cn("h-16 w-32 shrink-0", c.trendType === "negative" ? "text-destructive" : "text-success")}>
                  <Sparkline data={c.data} height={64} />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});
