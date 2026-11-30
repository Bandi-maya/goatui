"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LoopRangeRowProps extends Base {
  /** First bar of the loop, from 1. */
  start: number;
  end: number;
  totalBars: number;
  onRangeChange: (start: number, end: number) => void;
}

/** Loop section range row in bars, with widen and narrow buttons. */
export const LoopRangeRow = React.forwardRef<HTMLDivElement, LoopRangeRowProps>(({ start, end, totalBars, onRangeChange, className, label, ...props }, ref) => {
  const t = Math.max(1, totalBars);
  const s = Math.min(t, Math.max(1, start));
  const e = Math.min(t, Math.max(s, end));
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex flex-wrap items-center gap-2">
        <p className="m-0 min-w-[8rem] flex-1 text-sm font-semibold tabular-nums text-foreground">{label ?? "Loop"} bars {s} to {e}</p>
        <button type="button" disabled={e - s < 1} onClick={() => onRangeChange(s + 1, e)} aria-label="Narrow loop" className="h-8 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">Narrow</button>
        <button type="button" disabled={s <= 1 && e >= t} onClick={() => onRangeChange(Math.max(1, s - 1), Math.min(t, e + 1))} aria-label="Widen loop" className="h-8 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">Widen</button>
      </div>
      <div className="relative mt-2 h-2 rounded-full bg-muted" aria-hidden><div className="absolute top-0 h-full rounded-full bg-primary" style={{ left: `${((s - 1) / t) * 100}%`, width: `${((e - s + 1) / t) * 100}%` }} /></div>
    </div>
  );
});
LoopRangeRow.displayName = "LoopRangeRow";
