"use client";

import * as React from "react";
import { GlassPanel } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassPricingCycle {
  id: string;
  label: string;
  price: string;
  note: string;
}

export interface GlassPricingToggleProps {
  plan: string;
  cycles: readonly GlassPricingCycle[];
  features?: readonly string[];
  /** Action label. Default "Choose plan". */
  cta?: string;
  onChoose?: (cycleId: string) => void;
  defaultCycle?: string;
  className?: string;
}

/** Billing cycle switch above a glass price card. The price and note change with the cycle. */
function GlassPricingToggle({ plan, cycles, features = [], cta = "Choose plan", onChoose, defaultCycle, className }: GlassPricingToggleProps) {
  const [id, setId] = React.useState(defaultCycle ?? cycles[0]?.id);
  const c = cycles.find((x) => x.id === id) ?? cycles[0];
  return (
    <div className={cn("max-w-sm", className)}>
      <div role="radiogroup" aria-label="Billing cycle" className="mx-auto flex w-fit gap-1 rounded-full border border-border bg-card p-1">
        {cycles.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={x.id === id} onClick={() => setId(x.id)} className={cn("min-h-11 rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", x.id === id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted")}>
            {x.label}
          </button>
        ))}
      </div>
      <GlassPanel height={260} radius={22} className="mt-3">
        {c && (
          <div className="w-full text-left text-white">
            <span className="text-sm text-white/80">{plan}</span>
            <p aria-live="polite" className="text-4xl font-bold tabular-nums">{c.price}</p>
            <p className="text-xs text-white/80">{c.note}</p>
            <ul className="mt-2 space-y-1 text-sm">{features.map((f) => <li key={f}>{f}</li>)}</ul>
            <button type="button" onClick={() => onChoose?.(c.id)} className="mt-3 min-h-11 rounded-full bg-white px-6 text-sm font-semibold text-black transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{cta}</button>
          </div>
        )}
      </GlassPanel>
    </div>
  );
}

export { GlassPricingToggle };
