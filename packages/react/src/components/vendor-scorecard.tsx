"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Bar, card, type Tone } from "../lib/status-kit";

export interface VendorMetric { id: string; label: string; /** 0 to 100 */ value: number }
export interface VendorScorecardProps {
  vendor: string;
  period?: string;
  metrics: readonly VendorMetric[];
  /** Score at or above which a metric counts as good. Default 80. */
  good?: number;
  /** Below this the metric is a concern. Default 60. */
  concern?: number;
  className?: string;
}

const rate = (v: number, g: number, c: number): { word: string; tone: Tone } => (v >= g ? { word: "Good", tone: "ok" } : v < c ? { word: "Concern", tone: "bad" } : { word: "Fair", tone: "warn" });

/** Supplier performance. Overall is the mean; each metric shows its value and a worded rating. */
function VendorScorecard({ vendor, period, metrics, good = 80, concern = 60, className }: VendorScorecardProps) {
  const avg = metrics.length ? Math.round(metrics.reduce((a, m) => a + m.value, 0) / metrics.length) : 0;
  const o = rate(avg, good, concern);
  return (
    <section aria-label={`Scorecard for ${vendor}`} className={cn(card, "w-full max-w-md space-y-3", className)}>
      <header className="flex items-start justify-between"><div><h3 className="text-sm font-semibold text-foreground">{vendor}</h3>{period && <p className="text-xs text-muted-foreground">{period}</p>}</div><p className="text-right"><span className="text-2xl font-semibold tabular-nums text-foreground">{avg}</span><span className="block text-xs text-muted-foreground">{o.word}</span></p></header>
      <ul className="space-y-2">{metrics.map((m) => { const r = rate(m.value, good, concern); return (
        <li key={m.id}><div className="mb-1 flex justify-between text-xs"><span className="text-foreground">{m.label}</span><span className="tabular-nums text-muted-foreground">{m.value}, {r.word}</span></div><Bar value={m.value} tone={r.tone} label={m.label} /></li>); })}</ul>
    </section>
  );
}

export { VendorScorecard };
