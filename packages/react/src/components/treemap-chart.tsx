"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface TreemapItem {
  id: string;
  label: string;
  value: number;
}
export interface TreemapChartProps extends Omit<LoaderBaseProps, "children" | "onSelect"> {
  items: TreemapItem[];
  height?: number;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

interface Rect { item: TreemapItem; x: number; y: number; w: number; h: number }

/** Slice-and-dice split that alternates direction, largest first. */
function layout(items: TreemapItem[], x: number, y: number, w: number, h: number, horizontal: boolean): Rect[] {
  if (items.length === 0) return [];
  if (items.length === 1) return [{ item: items[0], x, y, w, h }];
  const total = items.reduce((n, i) => n + i.value, 0) || 1;
  const first = items[0];
  const share = first.value / total;
  if (horizontal) {
    const fw = w * share;
    return [{ item: first, x, y, w: fw, h }, ...layout(items.slice(1), x + fw, y, w - fw, h, false)];
  }
  const fh = h * share;
  return [{ item: first, x, y, w, h: fh }, ...layout(items.slice(1), x, y + fh, w, h - fh, true)];
}

/** Treemap with area proportional to value. Cells are buttons. */
export const TreemapChart = React.forwardRef<HTMLDivElement, TreemapChartProps>(({ items, height = 180, selectedId, onSelect, className, label = "Treemap", ...props }, ref) => {
  const sorted = [...items].filter((i) => i.value > 0).sort((a, b) => b.value - a.value);
  const total = sorted.reduce((n, i) => n + i.value, 0) || 1;
  const rects = layout(sorted, 0, 0, 100, 100, true);
  return (
    <div ref={ref} role="group" aria-label={label} className={cn("relative box-border w-full max-w-md overflow-hidden rounded-xl bg-border", className)} style={{ height }} {...props}>
      {rects.map((r, k) => {
        const on = selectedId === r.item.id;
        return (
          <button key={r.item.id} type="button" aria-pressed={on} onClick={() => onSelect?.(r.item.id)} aria-label={`${r.item.label}, ${Math.round((r.item.value / total) * 100)}%`} className={cn("absolute box-border flex appearance-none flex-wrap content-start items-baseline gap-x-2 overflow-hidden border-0 p-2 text-left outline-none transition-[filter,transform] hover:brightness-110 active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring motion-reduce:active:scale-100", on ? "bg-primary text-primary-foreground" : k % 2 ? "bg-primary/55 text-primary-foreground" : "bg-primary/80 text-primary-foreground")} style={{ left: `calc(${r.x}% + 1px)`, top: `calc(${r.y}% + 1px)`, width: `calc(${r.w}% - 2px)`, height: `calc(${r.h}% - 2px)` }}>
            <span className="truncate text-xs font-semibold">{r.item.label}</span>
            <span className="text-[11px] tabular-nums opacity-80">{Math.round((r.item.value / total) * 100)}%</span>
          </button>
        );
      })}
    </div>
  );
});
TreemapChart.displayName = "TreemapChart";
