"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StockStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  min?: number;
  /** Units in stock. The stepper never goes above it. */
  stock: number;
  /** Stock at or below this shows a low stock hint. */
  lowAt?: number;
  onValueChange?: (value: number) => void;
}

/** A quantity stepper tied to stock. It says how many are left in words, tells you when the maximum is reached and disables the plus button there. */
const StockStepper = React.forwardRef<HTMLDivElement, StockStepperProps>(({ value, defaultValue = 1, min = 1, stock, lowAt = 5, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), raw = value ?? inner;
  const v = Math.min(Math.max(raw, Math.min(min, stock)), stock), out = stock <= 0;
  const set = (n: number) => { const t = Math.min(Math.max(n, min), stock); setInner(t); onValueChange?.(t); };
  const btn = `flex h-11 w-11 items-center justify-center text-lg text-foreground active:scale-[0.92] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`;
  const hint = out ? "Out of stock" : v >= stock ? `Maximum reached, only ${stock} in stock` : stock <= lowAt ? `Only ${stock} left in stock` : "In stock";
  return (
    <div ref={ref} className={cn("inline-flex flex-col gap-1", className)} {...props}>
      <div role="group" aria-label="Quantity" className="inline-flex w-fit items-center rounded-md border border-border bg-card">
        <button type="button" aria-label="Decrease quantity" disabled={out || v <= min} onClick={() => set(v - 1)} className={btn}><span aria-hidden>-</span></button>
        <input aria-label="Quantity" inputMode="numeric" disabled={out} value={out ? 0 : v} onChange={(e) => { const n = parseInt(e.target.value.replace(/\D/g, ""), 10); if (!Number.isNaN(n)) set(n); }} className={cn("h-11 w-12 bg-transparent text-center text-base tabular-nums text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")} />
        <button type="button" aria-label="Increase quantity" disabled={out || v >= stock} onClick={() => set(v + 1)} className={btn}><span aria-hidden>+</span></button>
      </div>
      <p role="status" className={cn("text-xs", stock <= lowAt ? "font-medium text-foreground" : "text-muted-foreground")}>{hint}</p>
    </div>
  );
});
StockStepper.displayName = "StockStepper";

export { StockStepper };
