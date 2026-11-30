"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface SmallMultiple {
  id: string;
  title: string;
  values: number[];
}
export interface SmallMultiplesGridProps extends Omit<LoaderBaseProps, "children" | "onSelect"> {
  series: SmallMultiple[];
  /** Grid columns at the widest size. */
  columns?: number;
  /** Use one y scale for every panel. */
  sharedScale?: boolean;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

/** Grid of tiny line panels that share a scale so shapes compare at a glance. */
export const SmallMultiplesGrid = React.forwardRef<HTMLDivElement, SmallMultiplesGridProps>(
  ({ series, columns = 3, sharedScale = true, selectedId, onSelect, className, label = "Small multiples", style, ...props }, ref) => {
    const gmax = Math.max(1, ...series.flatMap((s) => s.values));
    return (
      <div ref={ref} role="list" aria-label={label} className={cn("box-border grid w-full gap-2", className)} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, ...style }} {...props}>
        {series.map((s) => {
          const max = sharedScale ? gmax : Math.max(1, ...s.values);
          const n = Math.max(1, s.values.length - 1);
          const pts = s.values.map((v, i) => `${(i / n) * 100},${36 - (v / max) * 32}`);
          const last = s.values[s.values.length - 1] ?? 0;
          const on = selectedId === s.id;
          return (
            <button key={s.id} role="listitem" type="button" aria-pressed={on} onClick={() => onSelect?.(s.id)} className={cn("box-border grid min-w-0 appearance-none gap-1 rounded-lg border bg-card p-2 text-left transition-[border-color,transform] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", on ? "border-primary" : "border-border")}>
              <span className="flex items-baseline justify-between gap-1">
                <span className="m-0 truncate text-[11px] font-medium text-muted-foreground">{s.title}</span>
                <span className="text-xs font-semibold tabular-nums text-foreground">{last}</span>
              </span>
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="block h-10 w-full" aria-hidden="true">
                <line x1="0" y1="36" x2="100" y2="36" className="stroke-border" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <motion.polyline points={pts.join(" ")} fill="none" className="stroke-primary" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={springSoft} />
              </svg>
            </button>
          );
        })}
      </div>
    );
  },
);
SmallMultiplesGrid.displayName = "SmallMultiplesGrid";
