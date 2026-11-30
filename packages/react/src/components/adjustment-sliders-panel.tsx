"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Adjustment {
  id: string;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  /** Value the slider resets to. */
  defaultValue?: number;
}

export interface AdjustmentSlidersPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  adjustments: readonly Adjustment[];
  /** Current value per adjustment id. Missing ids use the adjustment's default. */
  values: Readonly<Record<string, number>>;
  onValueChange: (id: string, value: number) => void;
  /** Called by Reset all. When omitted, Reset all calls onValueChange for each changed slider. */
  onResetAll?: () => void;
}

/** Photo adjustment sliders (exposure, contrast, and so on) with live values, per-slider reset and Reset all. */
const AdjustmentSlidersPanel = React.forwardRef<HTMLDivElement, AdjustmentSlidersPanelProps>(({ adjustments, values, onValueChange, onResetAll, className, ...props }, ref) => {
  const id = React.useId();
  const def = (a: Adjustment) => a.defaultValue ?? 0;
  const val = (a: Adjustment) => values[a.id] ?? def(a);
  const changed = adjustments.filter((a) => val(a) !== def(a));
  return (
    <div ref={ref} className={cn("space-y-3 rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Adjustments</h3>
        <button type="button" disabled={changed.length === 0} onClick={() => (onResetAll ? onResetAll() : changed.forEach((a) => onValueChange(a.id, def(a))))} className="min-h-8 cursor-pointer rounded-md px-2 text-xs text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Reset all</button>
      </div>
      {adjustments.length === 0 && <p className="text-xs text-muted-foreground">No adjustments.</p>}
      {adjustments.map((a) => {
        const v = val(a);
        return (
          <div key={a.id} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor={`${id}-${a.id}`} className="font-medium">{a.label}</label>
              <span className="flex items-center gap-1">
                <output htmlFor={`${id}-${a.id}`} className="w-8 text-right tabular-nums text-muted-foreground">{v}</output>
                <button type="button" aria-label={`Reset ${a.label}`} disabled={v === def(a)} onClick={() => onValueChange(a.id, def(a))} className="size-6 cursor-pointer rounded text-muted-foreground hover:text-foreground disabled:invisible focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">↺</button>
              </span>
            </div>
            <input id={`${id}-${a.id}`} type="range" min={a.min ?? -100} max={a.max ?? 100} step={a.step ?? 1} value={v} onChange={(e) => onValueChange(a.id, Number(e.target.value))} className="h-5 w-full cursor-pointer accent-primary" />
          </div>
        );
      })}
    </div>
  );
});
AdjustmentSlidersPanel.displayName = "AdjustmentSlidersPanel";

export { AdjustmentSlidersPanel };
