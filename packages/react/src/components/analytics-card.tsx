"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline, TrendBadge } from "../lib/stat-shared";

export interface AnalyticsCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  value?: React.ReactNode;
  trend?: React.ReactNode;
  trendType?: "positive" | "negative" | "neutral";
  description?: React.ReactNode;
  chartData?: { value: number }[];
  chartType?: "area" | "bar" | "line";
}

/** Migration of gallery AnalyticsCard (app/components/ui/analytics-card). Recharts replaced by an inline SVG sparkline (no chart dependency). */
export const AnalyticsCard = React.forwardRef<HTMLDivElement, AnalyticsCardProps>(function AnalyticsCard(
  { className, title, value, trend, trendType = "neutral", description, chartData = [], chartType = "area", ...props }, ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "flex h-[180px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-popover p-5 text-left text-popover-foreground shadow-sm transition-shadow hover:shadow-md",
        className
      )}
      {...props}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="select-none text-xs font-bold uppercase tracking-wider text-muted-foreground">{title}</span>
          {trend && <TrendBadge trend={trend} trendType={trendType} className="border-0" />}
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold tracking-tight text-foreground">{value}</span>
          {description && <span className="text-xs font-semibold text-muted-foreground">{description}</span>}
        </div>
      </div>
      <div className="mt-4 h-14 w-full shrink-0 text-primary">
        <Sparkline data={chartData} type={chartType} height={56} />
      </div>
    </div>
  );
});
