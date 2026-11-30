"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline } from "../lib/stat-shared";

export interface MetricCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  value?: React.ReactNode;
  description?: React.ReactNode;
  /** Series for the sparkline, e.g. [{ value: 10 }, { value: 15 }]. */
  chartData?: { value: number }[];
}

/** Migration of gallery MetricCard (app/components/ui/metric-card). Recharts sparkline replaced by an inline SVG (no chart dependency). */
export const MetricCard = React.forwardRef<HTMLDivElement, MetricCardProps>(function MetricCard(
  { className, title, value, description, chartData = [], ...props }, ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "flex min-h-[160px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-shadow hover:shadow-md",
        className
      )}
      {...props}
    >
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</span>
        <h3 className="text-3xl font-black tracking-tight text-foreground">{value}</h3>
        {description && <p className="text-xs font-medium text-muted-foreground">{description}</p>}
      </div>
      {chartData.length > 0 && (
        <div className="-mx-6 -mb-6 mt-4 overflow-hidden text-primary">
          <Sparkline data={chartData} type="area" height={40} />
        </div>
      )}
    </div>
  );
});
