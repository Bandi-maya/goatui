"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PrintQtyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Quick quantities to press, for example 1, 10, 25, 50. */
  presets: number[];
  /** What is counted. Defaults to prints. */
  noun?: string;
  /** Lowest quantity. Defaults to 1. */
  min?: number;
  /** Highest quantity. Defaults to 500. */
  max?: number;
  /** Controlled quantity. */
  quantity?: number;
  /** Initial quantity when uncontrolled. Defaults to the first preset. */
  defaultQuantity?: number;
  /** Called with the new quantity. */
  onQuantityChange?: (quantity: number) => void;
}

const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};

/** A quantity row for print orders. Preset buttons for the usual quantities with aria-pressed on the one that matches, and a stepper for any other number that stops at the lowest and highest given. Written out as 25 prints. Limits are props. */
const PrintQtyRow = React.forwardRef<HTMLDivElement, PrintQtyRowProps>(({ presets, noun = "prints", min = 1, max = 500, quantity, defaultQuantity, onQuantityChange, className, ...props }, ref) => {
  const [q, setQ] = useCount(quantity, defaultQuantity ?? presets[0] ?? min, min, max, onQuantityChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div role="group" aria-label="Quick quantities" className="flex flex-wrap gap-1">{presets.map((p) => <button key={p} type="button" aria-pressed={p === q} onClick={() => setQ(p)} className={cn("min-h-10 min-w-10 rounded-md border-2 px-2 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", p === q ? "border-primary" : "border-border")}>{p}</button>)}</div>
      <div className="mt-2 flex items-center justify-between gap-2"><p className="text-sm font-semibold text-foreground">Other number</p><div className="flex items-center gap-2"><button type="button" aria-label="Fewer" disabled={q <= min} onClick={() => setQ(q - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[3rem] text-center text-sm font-semibold text-foreground">{q}</span><button type="button" aria-label="More" disabled={q >= max} onClick={() => setQ(q + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div></div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{q} {noun}{q <= min ? ", lowest" : q >= max ? ", highest" : ""}</p>
    </div>
  );
});
PrintQtyRow.displayName = "PrintQtyRow";

export { PrintQtyRow };
