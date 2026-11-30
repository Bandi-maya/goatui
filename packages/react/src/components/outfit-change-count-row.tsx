"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface OutfitChangeCountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  outfits?: number;
  included?: number;
  maxOutfits?: number;
  extraFee?: string;
  onChange?: (outfits: number) => void;
}

const STEP = "flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-sm font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50";

/** Outfit change count row: how many outfits for the session, with extras past the included count priced. */
export const OutfitChangeCountRow = React.forwardRef<HTMLDivElement, OutfitChangeCountRowProps>(function OutfitChangeCountRow(
  { className, outfits = 2, included = 2, maxOutfits = 5, extraFee = "$15 each extra", onChange, ...props }, ref
) {
  const [n, setN] = React.useState(outfits);
  const extra = Math.max(0, n - included);
  const set = (v: number) => { setN(v); onChange?.(v); };
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">Outfit changes</p>
        <p className={cn("break-words text-xs tabular-nums", extra > 0 ? "text-warning" : "text-muted-foreground")}>{extra > 0 ? `${extra} extra, ${extraFee}` : `${included} included`}</p>
      </div>
      <span className="flex shrink-0 items-center gap-2">
        <button type="button" aria-label="Fewer outfits" disabled={n <= 1} onClick={() => set(n - 1)} className={cn(STEP, FOCUS_RING)}>-</button>
        <span aria-live="polite" className="w-5 text-center text-sm font-semibold tabular-nums text-foreground">{n}</span>
        <button type="button" aria-label="More outfits" disabled={n >= maxOutfits} onClick={() => set(n + 1)} className={cn(STEP, FOCUS_RING)}>+</button>
      </span>
    </div>
  );
});
