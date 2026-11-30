"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline, TrendBadge } from "../lib/stat-shared";

export interface DashboardMetric {
  label: string;
  value: React.ReactNode;
  trend?: string;
  trendType?: "positive" | "negative" | "neutral";
  data?: { value: number }[];
}

export interface DashboardActivityItem {
  id: string;
  title: React.ReactNode;
  meta?: React.ReactNode;
}

export interface DashboardGridPageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  metrics?: DashboardMetric[];
  activityTitle?: React.ReactNode;
  activity?: DashboardActivityItem[];
  /** Optional slot for a larger chart/table panel beside the activity feed. */
  panel?: React.ReactNode;
  panelTitle?: React.ReactNode;
}

/** Migration of gallery dashboard-page-1 (goat-blocks): metric card grid + activity feed. */
export const DashboardGridPage = React.forwardRef<HTMLDivElement, DashboardGridPageProps>(function DashboardGridPage(
  { className, title, metrics = [], activityTitle = "Recent activity", activity = [], panel, panelTitle, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full space-y-6", className)} {...props}>
      {title && <h2 className="text-lg font-semibold text-foreground">{title}</h2>}
      {metrics.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{m.label}</span>
                {m.trend && <TrendBadge trend={m.trend} trendType={m.trendType} className="border-0" />}
              </div>
              <div className="mt-2 text-2xl font-bold tracking-tight tabular-nums text-foreground">{m.value}</div>
              {m.data && m.data.length > 0 && (
                <div className="mt-2 text-primary"><Sparkline data={m.data} height={32} /></div>
              )}
            </div>
          ))}
        </div>
      )}
      <div className={cn("grid gap-4", panel && "xl:grid-cols-3")}>
        {panel && (
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm xl:col-span-2" aria-label={typeof panelTitle === "string" ? panelTitle : undefined}>
            {panelTitle && <h3 className="mb-3 text-sm font-semibold text-foreground">{panelTitle}</h3>}
            {panel}
          </section>
        )}
        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm" aria-label={typeof activityTitle === "string" ? activityTitle : "Activity"}>
          <h3 className="text-sm font-semibold text-foreground">{activityTitle}</h3>
          <ul className="mt-3 divide-y divide-border">
            {activity.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 py-2.5">
                <span className="min-w-0 truncate text-sm text-foreground">{a.title}</span>
                {a.meta && <span className="shrink-0 text-xs text-muted-foreground">{a.meta}</span>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
});
