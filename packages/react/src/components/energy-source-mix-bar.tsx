"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EnergySource { id: string; label: string; /** Share or amount; shares are normalised to 100. */ value: number; renewable?: boolean; /** Any CSS color for the segment. */ color: string }
export interface EnergySourceMixBarProps {
  sources: readonly EnergySource[];
  className?: string;
}

/** Where the energy comes from. Segments plus a legend that spells out every name and percent; the renewable share is stated. */
function EnergySourceMixBar({ sources, className }: EnergySourceMixBarProps) {
  const total = sources.reduce((a, s) => a + s.value, 0) || 1;
  const pct = (v: number) => Math.round((v / total) * 100);
  const ren = pct(sources.filter((s) => s.renewable).reduce((a, s) => a + s.value, 0));
  return (
    <figure className={cn("w-full max-w-md text-card-foreground", className)}>
      <div role="img" aria-label={`Energy mix: ${sources.map((s) => `${s.label} ${pct(s.value)} percent`).join(", ")}`} className="flex h-4 overflow-hidden rounded-full bg-muted">
        {sources.map((s) => <span key={s.id} className="h-full border-r border-background last:border-0" style={{ width: `${(s.value / total) * 100}%`, background: s.color }} />)}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
        {sources.map((s) => <li key={s.id} className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 shrink-0 rounded-sm" style={{ background: s.color }} /><span className="flex-1 text-foreground">{s.label}{s.renewable ? <span className="text-xs text-muted-foreground"> (renewable)</span> : null}</span><span className="tabular-nums text-muted-foreground">{pct(s.value)}%</span></li>)}
      </ul>
      <figcaption className="mt-2 text-sm font-medium text-foreground">{ren} percent renewable</figcaption>
    </figure>
  );
}

export { EnergySourceMixBar };
