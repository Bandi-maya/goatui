"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface CartQuantityControlProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  /** Per order limit. Shows a note at the limit. */
  max?: number;
  /** Note shown at max. Default "Max N per order". */
  maxNote?: string;
}

/** Quantity stepper with a per order limit note. Typing is clamped on blur. */
export const CartQuantityControl = React.forwardRef<HTMLDivElement, CartQuantityControlProps>(({ value, onValueChange, min = 1, max = 10, maxNote, className, label, ...props }, ref) => {
  const [draft, setDraft] = React.useState<string | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const commit = () => { if (draft !== null) { const n = parseInt(draft, 10); onValueChange(Number.isNaN(n) ? value : clamp(n)); setDraft(null); } };
  const btn = "h-9 w-9 appearance-none border-0 bg-transparent p-0 text-base font-semibold text-foreground transition-transform hover:bg-muted active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:opacity-40 motion-reduce:active:scale-100";
  return (
    <div ref={ref} className={cn("box-border grid w-fit gap-1", className)} {...props}>
      <div role="group" aria-label={label ?? "Quantity"} className="flex items-center overflow-hidden rounded-lg border border-border bg-card">
        <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onValueChange(clamp(value - 1))} className={btn}>-</button>
        <input aria-label="Quantity" inputMode="numeric" value={draft ?? String(value)} onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter") commit(); }} className="box-border h-9 w-12 border-0 bg-transparent p-0 text-center text-sm font-semibold tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" />
        <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onValueChange(clamp(value + 1))} className={btn}>+</button>
      </div>
      {value >= max && <span role="status" className="text-[11px] text-warning">{maxNote ?? `Max ${max} per order`}</span>}
    </div>
  );
});
CartQuantityControl.displayName = "CartQuantityControl";
