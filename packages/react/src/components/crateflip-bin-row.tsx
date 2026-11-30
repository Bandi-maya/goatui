"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipBinRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bins in the shop. */
  bins: CrateflipBin[];
}

export interface CrateflipBin {
  id: string;
  /** Bin as written, for example Jazz. */
  label: string;
  /** Records in the bin. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A bin count row. One bar per bin sized by its records and a line in words (3 bins, 560 records, largest Rock 340). Counts are props from the shop, nothing is moved. */
const CrateflipBinRow = React.forwardRef<HTMLDivElement, CrateflipBinRowProps>(({ bins, className, ...props }, ref) => {
  const total = bins.reduce((a, b) => a + b.count, 0);
  const top = Math.max(...bins.map((b) => b.count), 1);
  const big = bins.reduce<CrateflipBin | undefined>((a, b) => (!a || b.count > a.count ? b : a), undefined);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-col gap-2">{bins.map((b) => (<div key={b.id} className="flex items-center gap-3"><span className="w-16 shrink-0 text-xs font-semibold text-foreground">{b.label}</span><span className="h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(b.count / top) * 60}%`, minWidth: "0.25rem" }} /><span className="text-xs text-muted-foreground">{b.count}</span></div>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{big ? `${plural(bins.length, "bin")}, ${plural(total, "record")}, largest ${big.label} ${big.count}` : "No bins"}</p>
    </div>
  );
});
CrateflipBinRow.displayName = "CrateflipBinRow";

export { CrateflipBinRow };
