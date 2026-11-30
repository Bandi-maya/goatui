"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BayFeature = "ev" | "accessible" | "oversized" | "two-wheeler";

export interface BayFeatureChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  feature?: BayFeature;
  free?: number;
  total?: number;
}

const FEATURE_META: Record<BayFeature, { label: string; tone: string }> = {
  ev: { label: "EV charging", tone: "bg-success/10 text-success" },
  accessible: { label: "Accessible", tone: "bg-primary/10 text-primary" },
  oversized: { label: "Oversized", tone: "bg-warning/10 text-warning" },
  "two-wheeler": { label: "Two-wheeler", tone: "bg-muted text-muted-foreground" },
};

/** Bay feature chip: bay category with free and total counts. */
export const BayFeatureChip = React.forwardRef<HTMLDivElement, BayFeatureChipProps>(function BayFeatureChip(
  { className, feature = "ev", free = 4, total = 12, ...props }, ref
) {
  const meta = FEATURE_META[feature];
  const full = free === 0;
  return (
    <div
      ref={ref}
      className={cn("inline-flex max-w-full items-center gap-1.5 rounded-full border border-border py-1 pl-2.5 pr-1.5", className)}
      {...props}
    >
      <span className="min-w-0 break-words text-xs font-medium text-foreground">{meta.label}</span>
      <span className={cn("shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums", full ? "bg-destructive/10 text-destructive" : meta.tone)}>
        {full ? "Full" : `${free}/${total}`}
      </span>
    </div>
  );
});
