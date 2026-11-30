"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface CampaignMetric {
  label: string;
  value: string;
  /** Percent change versus the previous period. */
  delta?: number;
}
export interface CampaignSummaryCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  name: string;
  status: "draft" | "live" | "paused" | "ended";
  channel?: string;
  dateRange?: string;
  metrics: CampaignMetric[];
}

const STATUS = { draft: "bg-muted text-muted-foreground", live: "bg-success/15 text-success", paused: "bg-warning/15 text-foreground", ended: "bg-muted text-muted-foreground" } as const;

/** Campaign header with status and a grid of headline metrics with deltas. */
export const CampaignSummaryCard = React.forwardRef<HTMLDivElement, CampaignSummaryCardProps>(({ name, status, channel, dateRange, metrics, className, label, ...props }, ref) => (
  <article ref={ref} aria-label={label ?? name} className={cn("box-border w-full max-w-md rounded-xl border border-border bg-card p-4", className)} {...props}>
    <div className="flex items-start justify-between gap-3">
      <div className="grid min-w-0 gap-0.5">
        <h3 className="m-0 truncate text-sm font-semibold text-foreground">{name}</h3>
        <p className="m-0 truncate text-xs text-muted-foreground">{[channel, dateRange].filter(Boolean).join(", ")}</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold capitalize", STATUS[status])}>{status}</span>
    </div>
    <dl className="m-0 mt-4 grid grid-cols-3 gap-3">
      {metrics.map((m) => (
        <div key={m.label} className="grid gap-0.5">
          <dt className="text-[11px] text-muted-foreground">{m.label}</dt>
          <dd className="m-0 text-base font-semibold tabular-nums text-foreground">{m.value}</dd>
          {m.delta !== undefined && <dd className={cn("m-0 text-[11px] tabular-nums", m.delta >= 0 ? "text-success" : "text-destructive")}>{m.delta >= 0 ? "+" : ""}{m.delta}%<span className="sr-only"> vs previous</span></dd>}
        </div>
      ))}
    </dl>
  </article>
));
CampaignSummaryCard.displayName = "CampaignSummaryCard";
