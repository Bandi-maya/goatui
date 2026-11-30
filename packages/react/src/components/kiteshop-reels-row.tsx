"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopReelsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Line strengths with the reels in stock. */
  strengths: KiteshopReel[];
}

export interface KiteshopReel {
  id: string;
  /** Test weight in kilograms. */
  kg: number;
  /** Reels in stock. */
  reels: number;
}

/** A line reels row. A reel disc for each test weight with the kilograms in it and the reel count under it, the strongest solid, and a line in words (Reels 3 strengths, 20 reels, strongest 50 kg). Counts are props from the counter, display only, nothing is advised. */
const KiteshopReelsRow = React.forwardRef<HTMLDivElement, KiteshopReelsRowProps>(({ strengths, className, ...props }, ref) => {
  const total = strengths.reduce((a, s) => a + s.reels, 0);
  const top = Math.max(0, ...strengths.map((s) => s.kg));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2 text-xs font-bold tabular-nums">{strengths.map((s) => (<li key={s.id} className="flex flex-col items-center gap-1"><span className={cn("flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground", s.kg === top ? "bg-foreground text-background" : "bg-card text-foreground")}><span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-current">{s.kg}</span></span><span className="text-foreground">x{s.reels}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{strengths.length === 0 || total === 0 ? "Reels none listed" : `Reels ${strengths.length} ${strengths.length === 1 ? "strength" : "strengths"}, ${total} ${total === 1 ? "reel" : "reels"}, strongest ${top} kg`}</p>
    </div>
  );
});
KiteshopReelsRow.displayName = "KiteshopReelsRow";

export { KiteshopReelsRow };
