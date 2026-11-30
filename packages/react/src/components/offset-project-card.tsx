"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Bar, card, smallBtn } from "../lib/status-kit";

export interface OffsetProjectCardProps {
  name: string;
  location?: string;
  kind?: string;
  /** Tonnes already funded and the project target. */
  funded: number;
  target: number;
  /** Price per tonne. */
  pricePerTonne: number;
  currency?: string;
  locale?: string;
  onSupport?: (tonnes: number, cost: number) => void;
  className?: string;
}

/** A carbon offset project. Shows funding progress, lets you pick tonnes (capped by what is still needed) and shows the cost before Support. */
function OffsetProjectCard({ name, location, kind, funded, target, pricePerTonne, currency = "USD", locale = "en-US", onSupport, className }: OffsetProjectCardProps) {
  const [added, setAdded] = React.useState(0);
  const [tonnes, setTonnes] = React.useState(1);
  const [done, setDone] = React.useState<number | null>(null);
  const f = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const total = funded + added;
  const left = Math.max(0, target - total);
  const t = Math.min(tonnes, left);
  const btn = "min-h-11 min-w-11 rounded-lg border border-border text-lg text-foreground hover:bg-muted active:scale-95 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <section aria-label={`Offset project: ${name}`} className={cn(card, "w-full max-w-md space-y-3", className)}>
      <header><h3 className="text-sm font-semibold text-foreground">{name}</h3><p className="text-xs text-muted-foreground">{[kind, location].filter(Boolean).join(", ")}</p></header>
      <div><Bar value={total} max={target} tone={left === 0 ? "ok" : "info"} label="Funding progress" /><p className="mt-1 text-xs text-muted-foreground">{total.toLocaleString()} of {target.toLocaleString()} tonnes funded{left === 0 ? ", fully funded" : `, ${left.toLocaleString()} to go`}</p></div>
      {left > 0 && <div className="flex items-center gap-2"><button type="button" className={btn} aria-label="Fewer tonnes" disabled={t <= 1} onClick={() => setTonnes(Math.max(1, t - 1))}>&minus;</button><span className="w-24 text-center text-sm tabular-nums text-foreground">{t} tonne{t === 1 ? "" : "s"}</span><button type="button" className={btn} aria-label="More tonnes" disabled={t >= left} onClick={() => setTonnes(t + 1)}>+</button><span className="ml-auto text-sm font-medium tabular-nums text-foreground">{f(t * pricePerTonne)}</span></div>}
      <p role="status" className="text-sm text-success">{done !== null ? `Thank you. ${done} tonne${done === 1 ? "" : "s"} added.` : ""}</p>
      {left > 0 && <button type="button" className={cn(smallBtn, "w-full bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setAdded(added + t); setDone(t); setTonnes(1); onSupport?.(t, t * pricePerTonne); }}>Support this project</button>}
    </section>
  );
}

export { OffsetProjectCard };
