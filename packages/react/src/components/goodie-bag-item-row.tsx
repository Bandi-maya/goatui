"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GoodieBagItemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  item: string;
  /** How many go in each bag. */
  perBag: number;
  /** Number of bags to fill. */
  bags: number;
  /** Bags that already have this item. */
  packed?: number;
  defaultPacked?: number;
  onPackedChange?: (packed: number) => void;
}

/** A goodie bag item row. The item and how many go in each bag, a bar and words for bags packed (4 of 12 bags, or All bags packed), and minus and plus buttons that step the packed count. */
const GoodieBagItemRow = React.forwardRef<HTMLDivElement, GoodieBagItemRowProps>(({ item, perBag, bags, packed, defaultPacked = 0, onPackedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultPacked);
  const v = packed ?? inner;
  const set = (n: number) => { const c = Math.min(bags, Math.max(0, n)); if (packed === undefined) setInner(c); onPackedChange?.(c); };
  const btn = "flex h-9 w-9 items-center justify-center rounded-md border-2 border-foreground text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-2 rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{item}</p>
        <p className="text-xs text-muted-foreground">{perBag} per bag</p>
        <div role="progressbar" aria-label={`${item} packed`} aria-valuemin={0} aria-valuemax={bags} aria-valuenow={v} className="mt-1 h-1.5 overflow-hidden rounded-sm border border-border bg-muted"><div className="h-full bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${bags ? (v / bags) * 100 : 0}%` }} /></div>
        <p role="status" className="mt-1 text-xs font-semibold tabular-nums text-foreground">{v >= bags ? "All bags packed" : `${v} of ${bags} bags`}</p>
      </div>
      <button type="button" aria-label={`Fewer bags packed with ${item}`} disabled={v <= 0} onClick={() => set(v - 1)} className={btn}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12" /></svg></button>
      <button type="button" aria-label={`More bags packed with ${item}`} disabled={v >= bags} onClick={() => set(v + 1)} className={btn}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12M10 4v12" /></svg></button>
    </div>
  );
});
GoodieBagItemRow.displayName = "GoodieBagItemRow";

export { GoodieBagItemRow };
