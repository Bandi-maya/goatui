"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PracticeFocusItem {
  label: string;
  minutes: number;
}

export interface PracticeFocusSplitProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: PracticeFocusItem[];
  period?: string;
}

const DEMO: PracticeFocusItem[] = [
  { label: "Scales", minutes: 45 },
  { label: "Repertoire", minutes: 120 },
  { label: "Sight reading", minutes: 30 },
  { label: "Theory", minutes: 25 },
];

const TONES = ["bg-primary", "bg-success", "bg-warning", "bg-info"];

/** Practice focus split: this week's minutes per focus area, stacked bar. */
export const PracticeFocusSplit = React.forwardRef<HTMLDivElement, PracticeFocusSplitProps>(function PracticeFocusSplit(
  { className, items = DEMO, period = "This week", ...props }, ref
) {
  const total = items.reduce((s, i) => s + i.minutes, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{period}</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{total} min</span>
      </div>
      <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label={`Practice split: ${items.map((i) => `${i.label} ${i.minutes} minutes`).join(", ")}`}>
        {items.map((item, i) => (
          <div key={item.label} className={cn("h-full", TONES[i % TONES.length])} style={{ width: `${total > 0 ? (item.minutes / total) * 100 : 0}%` }} />
        ))}
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5 text-xs">
            <span aria-hidden className={cn("size-2 shrink-0 rounded-full", TONES[i % TONES.length])} />
            <span className="min-w-0 break-words text-muted-foreground">{item.label}</span>
            <span className="ml-auto shrink-0 tabular-nums text-foreground">{item.minutes}m</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
