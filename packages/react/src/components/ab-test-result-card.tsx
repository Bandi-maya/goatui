"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface AbVariant {
  name: string;
  visitors: number;
  conversions: number;
}
export interface AbTestResultCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  control: AbVariant;
  variant: AbVariant;
  /** Confidence percent supplied by your stats engine. */
  confidence: number;
  /** Confidence needed to call a winner. */
  threshold?: number;
}

/** A/B result: both rates, relative lift and a call of winner, loser or keep running. Statistics come from your own engine. */
export const AbTestResultCard = React.forwardRef<HTMLDivElement, AbTestResultCardProps>(({ title, control, variant, confidence, threshold = 95, className, label, ...props }, ref) => {
  const rate = (v: AbVariant) => (v.visitors > 0 ? (v.conversions / v.visitors) * 100 : 0);
  const rc = rate(control), rv = rate(variant);
  const lift = rc > 0 ? ((rv - rc) / rc) * 100 : 0;
  const called = confidence >= threshold;
  const verdict = !called ? "Keep running" : lift >= 0 ? `${variant.name} wins` : `${control.name} wins`;
  const max = Math.max(rc, rv, 0.01);
  return (
    <article ref={ref} aria-label={label ?? title} className={cn("box-border grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="m-0 text-sm font-semibold text-foreground">{title}</h3>
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold", !called ? "bg-muted text-muted-foreground" : "bg-success/15 text-success")}>{verdict}</span>
      </div>
      {[[control, rc], [variant, rv]].map(([v, r]) => (
        <div key={(v as AbVariant).name} className="grid gap-1">
          <span className="flex justify-between text-xs"><span className="font-medium text-foreground">{(v as AbVariant).name}</span><span className="tabular-nums text-muted-foreground">{(r as number).toFixed(2)}% ({(v as AbVariant).conversions}/{(v as AbVariant).visitors})</span></span>
          <span className="relative h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true"><span className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${((r as number) / max) * 100}%` }} /></span>
        </div>
      ))}
      <p className="m-0 flex justify-between text-xs text-muted-foreground"><span>Lift <span className={cn("font-semibold tabular-nums", lift >= 0 ? "text-success" : "text-destructive")}>{lift >= 0 ? "+" : ""}{lift.toFixed(1)}%</span></span><span className="tabular-nums">{confidence}% confidence</span></p>
    </article>
  );
});
AbTestResultCard.displayName = "AbTestResultCard";
