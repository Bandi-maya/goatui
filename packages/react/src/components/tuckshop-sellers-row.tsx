"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopSellersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items sold, best seller first. */
  sellers: TuckshopSeller[];
}

export interface TuckshopSeller {
  id: string;
  /** Item as written. */
  label: string;
  /** Units sold. */
  count: number;
}

/** A top sellers row. A numbered line for each item in the order given with a bar sized by the count sold and the count at the right, and a line in words (Sellers top Toastie 40, 3 listed, 95 sold). Counts are props from the desk, nothing is advised. */
const TuckshopSellersRow = React.forwardRef<HTMLDivElement, TuckshopSellersRowProps>(({ sellers, className, ...props }, ref) => {
  const top = Math.max(1, ...sellers.map((s) => s.count));
  const total = sellers.reduce((a, s) => a + s.count, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-col gap-1.5">{sellers.map((s, i) => (<li key={s.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-4 shrink-0">{i + 1}</span><span className="w-16 shrink-0 truncate">{s.label}</span><span className="flex-1"><span className="block h-3 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(s.count / top) * 100}%` }} /></span><span className="shrink-0">{s.count}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sellers.length === 0 ? "Sellers none sold" : `Sellers top ${sellers[0].label} ${sellers[0].count}, ${sellers.length} listed, ${total} sold`}</p>
    </div>
  );
});
TuckshopSellersRow.displayName = "TuckshopSellersRow";

export { TuckshopSellersRow };
