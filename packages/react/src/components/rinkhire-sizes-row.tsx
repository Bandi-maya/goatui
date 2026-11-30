"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireSizesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pairs in stock by size. */
  sizes: RinkhireSize[];
}

export interface RinkhireSize {
  id: string;
  /** Size as written. */
  label: string;
  /** Pairs in stock. */
  pairs: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A pairs by size row. One column per size, tall by its pairs in stock, with a dashed stub for a size at none, and a line in words (Size 5: 4, Size 6: 0, Size 7: 6, 10 pairs, 1 size out). Counts are props from the counter, nothing is advised. */
const RinkhireSizesRow = React.forwardRef<HTMLDivElement, RinkhireSizesRowProps>(({ sizes, className, ...props }, ref) => {
  const total = sizes.reduce((a, k) => a + k.pairs, 0);
  const most = Math.max(...sizes.map((k) => k.pairs), 1);
  const none = sizes.filter((k) => k.pairs === 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-end gap-2">{sizes.map((k) => (<span key={k.id} className="flex flex-1 flex-col items-center gap-1 text-xs font-semibold text-foreground"><span className={cn("block w-full rounded-md border-2 border-foreground", k.pairs === 0 ? "border-dashed bg-card" : "bg-foreground")} style={{ height: `${k.pairs === 0 ? 6 : Math.max(8, (k.pairs / most) * 48)}px` }} />{k.label}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${sizes.map((k) => `Size ${k.label}: ${k.pairs}`).join(", ")}, ${plural(total, "pair")}${none > 0 ? `, ${plural(none, "size")} out` : ""}`}</p>
    </div>
  );
});
RinkhireSizesRow.displayName = "RinkhireSizesRow";

export { RinkhireSizesRow };
