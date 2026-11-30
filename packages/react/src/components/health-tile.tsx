"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type HealthState = "healthy" | "degraded" | "down";
export interface HealthTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name: string;
  state: HealthState;
  /** Main figure, such as 182 ms. */
  metric: string;
  /** What the figure is, such as p95 latency. */
  metricLabel: string;
  /** Recent values for the small chart. */
  history?: readonly number[];
  note?: string;
}

const WORD: Record<HealthState, string> = { healthy: "Healthy", degraded: "Degraded", down: "Down" };

/** A system health tile. State is shape plus word: a filled circle for healthy, a half circle for degraded, a square cross for down. The history bars scale to the highest value. */
const HealthTile = React.forwardRef<HTMLDivElement, HealthTileProps>(({ name, state, metric, metricLabel, history = [], note, className, ...props }, ref) => {
  const max = Math.max(...history, 1);
  return (
    <div ref={ref} role="group" aria-label={`${name}: ${WORD[state]}`} className={cn("w-full max-w-xs rounded-md bg-card p-3", state === "down" ? "border-2 border-foreground" : state === "degraded" ? "border-2 border-dashed border-foreground" : "border border-border", className)} {...props}>
      <div className="flex items-center justify-between gap-2"><p className="truncate text-sm font-semibold text-foreground">{name}</p>
        <span className="flex items-center gap-1.5 text-xs font-medium text-foreground"><svg viewBox="0 0 12 12" aria-hidden className="h-3 w-3" fill="currentColor" stroke="currentColor" strokeWidth="1.4">{state === "healthy" ? <circle cx="6" cy="6" r="4.5" /> : state === "degraded" ? <><circle cx="6" cy="6" r="4.5" fill="none" /><path d="M6 1.5a4.5 4.5 0 000 9z" /></> : <><rect x="1.5" y="1.5" width="9" height="9" rx="1.5" fill="none" /><path d="M4 4l4 4M8 4L4 8" fill="none" /></>}</svg>{WORD[state]}</span></div>
      <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">{metric}</p>
      <p className="text-xs text-muted-foreground">{metricLabel}</p>
      {history.length > 0 && <div aria-hidden className="mt-2 flex h-8 items-end gap-0.5">{history.map((h, i) => <span key={i} className="flex-1 rounded-[2px] bg-foreground" style={{ height: `${Math.max((h / max) * 100, 6)}%`, opacity: i === history.length - 1 ? 1 : 0.45 }} />)}</div>}
      {note && <p className="mt-2 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
HealthTile.displayName = "HealthTile";

export { HealthTile };
