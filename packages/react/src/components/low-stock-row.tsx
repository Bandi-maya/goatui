"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LowStockRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item: string;
  /** Amount left. */
  left: number;
  /** Reorder level. */
  par: number;
  unit: string;
  /** Supplier name, optional. */
  supplier?: string;
  onReorder?: () => void;
}

/** An ingredient row for stock that is running low. Left against par in words, a level word (OK, Low, Out), a thin bar with a par tick and a Reorder button that is off when stock is fine. */
const LowStockRow = React.forwardRef<HTMLDivElement, LowStockRowProps>(({ item, left, par, unit, supplier, onReorder, className, ...props }, ref) => {
  const st = left <= 0 ? "Out" : left < par ? "Low" : "OK", pct = Math.min(100, (left / (par * 2)) * 100);
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 border-b border-border py-2", className)} {...props}>
      <div className="min-w-0 flex-1"><p className="flex items-center gap-2 text-sm font-semibold text-foreground"><span className="truncate">{item}</span><span className={cn("shrink-0 rounded-md border-2 border-foreground px-1.5 text-xs", st === "OK" ? "" : "bg-foreground text-background", st === "Out" && "border-dashed")}>{st}</span></p><p className="text-xs text-muted-foreground">{left} {unit} left, par {par}{supplier ? `, ${supplier}` : ""}</p><div aria-hidden className="relative mt-1 h-2 rounded-sm border border-foreground"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${pct}%` }} /><span className="absolute -inset-y-0.5 left-1/2 w-0.5 bg-foreground" /></div></div>
      <button type="button" disabled={st === "OK"} onClick={onReorder} aria-label={`Reorder ${item}`} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground disabled:border-border disabled:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Reorder</button>
    </div>
  );
});
LowStockRow.displayName = "LowStockRow";

export { LowStockRow };
