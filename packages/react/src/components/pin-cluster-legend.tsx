"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PinCategory { id: string; label: string; count: number; /** Any CSS color for the swatch. */ color: string }

export interface PinClusterLegendProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onChange"> {
  categories: PinCategory[];
  /** Ids currently hidden (controlled). Omit to manage internally. */
  hiddenIds?: string[];
  onHiddenChange?: (hidden: string[]) => void;
}

/** A map legend whose rows are toggles. Each shows a pin swatch and a count; hidden categories fade and strike through. */
const PinClusterLegend = React.forwardRef<HTMLUListElement, PinClusterLegendProps>(({ categories, hiddenIds, onHiddenChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>([]);
  const off = hiddenIds ?? inner;
  const toggle = (id: string) => { const n = off.includes(id) ? off.filter((x) => x !== id) : [...off, id]; if (hiddenIds === undefined) setInner(n); onHiddenChange?.(n); };
  const total = categories.filter((c) => !off.includes(c.id)).reduce((a, c) => a + c.count, 0);
  return (
    <ul ref={ref} aria-label={"Map legend, " + total + " pins shown"} className={cn("m-0 flex w-60 max-w-full list-none flex-col gap-1 rounded-2xl border border-border bg-card p-2", className)} {...props}>
      {categories.map((c) => {
        const isOff = off.includes(c.id);
        return (
          <li key={c.id}><button type="button" aria-pressed={!isOff} onClick={() => toggle(c.id)} className="flex min-h-11 w-full items-center gap-3 rounded-full px-3 text-left text-sm transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <svg aria-hidden viewBox="0 0 16 20" className="h-5 w-4 shrink-0 transition-opacity duration-200" style={{ opacity: isOff ? 0.3 : 1 }}><path d="M8 0C3.6 0 0 3.5 0 7.8 0 13.5 8 20 8 20s8-6.500 8-12.200C16 3.500 12.400 0 8 0Z" fill={c.color} /><circle cx="8" cy="7.800" r="3" fill="white" /></svg>
            <span className={cn("min-w-0 flex-1 truncate", isOff ? "text-muted-foreground line-through" : "text-foreground")}>{c.label}</span>
            <span className="tabular-nums text-xs text-muted-foreground">{c.count}</span>
          </button></li>
        );
      })}
    </ul>
  );
});
PinClusterLegend.displayName = "PinClusterLegend";

export { PinClusterLegend };
