"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TrendBadge } from "../lib/stat-shared";

export interface StatsCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  value?: React.ReactNode;
  trend?: string;
  trendType?: "positive" | "negative" | "neutral";
  description?: React.ReactNode;
  icon?: React.ReactNode;
}

/** Migration of gallery StatsCard (app/components/ui/stats-card). Palette colors converted to tokens. */
export const StatsCard = React.forwardRef<HTMLDivElement, StatsCardProps>(function StatsCard(
  { className, title, value, trend, trendType = "neutral", description, icon, ...props }, ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-shadow hover:shadow-md",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</span>
        {icon && (
          <div className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground shadow-sm">{icon}</div>
        )}
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-black tracking-tight text-foreground">{value}</span>
        {trend && <TrendBadge trend={trend} trendType={trendType} />}
      </div>
      {description && <p className="mt-2 text-xs font-medium text-muted-foreground">{description}</p>}
    </div>
  );
});
