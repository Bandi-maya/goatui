"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface Kpi {
  id: string;
  label: string;
  value: string;
  /** Change versus the previous period, in percent. Positive is up. */
  delta?: number;
  /** When true a rising delta is bad, for example churn or cost. */
  invert?: boolean;
}

export interface KpiStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  kpis: readonly Kpi[];
  /** Selected kpi id. Controlled. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** One row of headline numbers. Each cell is a button, and the chosen one is marked so a chart below can follow it. */
const KpiStrip = React.forwardRef<HTMLDivElement, KpiStripProps>(({ kpis, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [sel, setSel] = useControllable(value, defaultValue ?? kpis[0]?.id ?? "", onValueChange);
  return (
    <div ref={ref} role="tablist" aria-label="Key metrics" className={cn("grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-[repeat(var(--kpis),minmax(0,1fr))]", className)} style={{ "--kpis": Math.max(kpis.length, 1) } as React.CSSProperties} {...props}>
      {kpis.map((k) => {
        const on = k.id === sel;
        const good = k.delta == null ? null : (k.delta >= 0) !== !!k.invert;
        return (
          <button key={k.id} type="button" role="tab" aria-selected={on} onClick={() => setSel(k.id)} className={cn("relative flex min-h-16 flex-col items-start gap-0.5 px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", on ? "bg-muted" : "bg-card hover:bg-muted/50")}>
            <span className="truncate text-xs text-muted-foreground">{k.label}</span>
            <span className="text-lg font-semibold tabular-nums text-foreground">{k.value}</span>
            {k.delta != null && <span className={cn("text-xs tabular-nums", good ? "text-foreground" : "text-muted-foreground")}><span aria-hidden>{k.delta >= 0 ? "\u25B2" : "\u25BC"}</span> {Math.abs(k.delta)}%<span className="sr-only"> {good ? "better" : "worse"}</span></span>}
            {on && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" />}
          </button>
        );
      })}
    </div>
  );
});
KpiStrip.displayName = "KpiStrip";

export { KpiStrip };
