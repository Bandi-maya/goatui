"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopBandsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price bands with the pieces in each. */
  bands: PotteryshopBand[];
}

export interface PotteryshopBand {
  id: string;
  /** Band as written, such as 20 to 40. */
  label: string;
  /** Pieces in the band. */
  pieces: number;
}

/** A price bands row. A scale cut into a cell for each price band with the count in it and the band under it, the fullest band solid, and a line in words (Bands 4, 38 pieces, most 20 to 40). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopBandsRow = React.forwardRef<HTMLDivElement, PotteryshopBandsRowProps>(({ bands, className, ...props }, ref) => {
  const total = bands.reduce((a, b) => a + b.pieces, 0);
  const top = Math.max(0, ...bands.map((b) => b.pieces));
  const most = bands.find((b) => b.pieces === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <div className="flex overflow-hidden rounded-md border-2 border-foreground">{bands.map((b) => (<span key={b.id} className={cn("flex h-8 flex-1 items-center justify-center border-r-2 border-foreground last:border-r-0", b === most ? "bg-foreground text-background" : "bg-card")}>{b.pieces}</span>))}</div>
        <div className="mt-1 flex">{bands.map((b) => (<span key={b.id} className="flex-1 text-center">{b.label}</span>))}</div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bands.length === 0 || !most || total === 0 ? "Bands none priced" : `Bands ${bands.length}, ${total} ${total === 1 ? "piece" : "pieces"}, most ${most.label}`}</p>
    </div>
  );
});
PotteryshopBandsRow.displayName = "PotteryshopBandsRow";

export { PotteryshopBandsRow };
