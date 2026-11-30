"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Bar, card } from "../lib/status-kit";

export interface EmissionCategory { id: string; label: string; kg: number }
export interface EmissionsCategoryListProps {
  categories: readonly EmissionCategory[];
  unit?: string;
  title?: string;
  className?: string;
}

/** Emissions split by category, largest first, each with a bar, amount and share written as text. */
function EmissionsCategoryList({ categories, unit = "kg", title = "Emissions by category", className }: EmissionsCategoryListProps) {
  const sorted = [...categories].sort((a, b) => b.kg - a.kg);
  const total = sorted.reduce((a, c) => a + c.kg, 0);
  const max = sorted[0]?.kg ?? 1;
  return (
    <section aria-label={title} className={cn(card, "w-full max-w-md", className)}>
      <header className="mb-3 flex items-baseline justify-between"><h3 className="text-sm font-semibold text-foreground">{title}</h3><span className="text-xs tabular-nums text-muted-foreground">{total.toLocaleString()} {unit} total</span></header>
      <ol className="space-y-3">{sorted.map((c) => <li key={c.id}><div className="mb-1 flex justify-between text-sm"><span className="text-foreground">{c.label}</span><span className="tabular-nums text-muted-foreground">{c.kg.toLocaleString()} {unit}, {total ? Math.round((c.kg / total) * 100) : 0}%</span></div><Bar value={c.kg} max={max} label={c.label} /></li>)}</ol>
    </section>
  );
}

export { EmissionsCategoryList };
