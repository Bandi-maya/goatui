"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StorageSegment {
  id: string;
  label: string;
  value: number;
  /** Any CSS colour. Defaults to a neutral to primary ramp. */
  color?: string;
}

export interface StorageBarProps extends React.HTMLAttributes<HTMLDivElement> {
  segments: readonly StorageSegment[];
  /** Capacity the bar is drawn against. */
  total: number;
  unit?: string;
  title?: string;
}

const RAMP = ["var(--color-primary)", "hsl(172 55% 38%)", "hsl(38 90% 50%)", "hsl(0 0% 55%)", "hsl(350 70% 55%)", "hsl(200 70% 50%)"];

/** Capacity bar split by category. Hovering or focusing a legend row lifts its segment. */
export const StorageBar = React.forwardRef<HTMLDivElement, StorageBarProps>(
  ({ segments, total, unit = "GB", title = "Storage", className, ...props }, ref) => {
    const [active, setActive] = React.useState<string | null>(null);
    const used = segments.reduce((s, x) => s + Math.max(0, x.value), 0);
    const safeTotal = Math.max(total, used, 1);
    const color = (s: StorageSegment, i: number) => s.color ?? RAMP[i % RAMP.length];
    return (
      <div ref={ref} className={cn("w-fit min-w-0 max-w-full rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
        <div className="flex items-baseline justify-between gap-6">
          <h3 className="m-0 text-sm font-semibold">{title}</h3>
          <span className="text-sm tabular-nums text-muted-foreground">{used} / {total} {unit}</span>
        </div>
        <div role="img" aria-label={`${used} of ${total} ${unit} used`} className="mt-3 flex h-3 w-72 max-w-full gap-0.5 overflow-hidden rounded-full bg-muted">
          {segments.map((s, i) => (
            <span key={s.id} style={{ width: `${(Math.max(0, s.value) / safeTotal) * 100}%`, background: color(s, i) }} className={cn("h-full transition-[opacity,transform] duration-150 ease-out first:rounded-l-full last:rounded-r-full", active && active !== s.id && "opacity-40")} />
          ))}
        </div>
        <ul className="m-0 mt-3 grid list-none gap-0.5 p-0">
          {segments.map((s, i) => (
            <li key={s.id}>
              <button type="button" onPointerEnter={() => setActive(s.id)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(s.id)} onBlur={() => setActive(null)} className="flex min-h-11 w-full items-center gap-2 rounded-xl px-2 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: color(s, i) }} />
                <span className="min-w-0 flex-1 truncate">{s.label}</span>
                <span className="tabular-nums text-muted-foreground">{s.value} {unit}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  },
);
StorageBar.displayName = "StorageBar";
