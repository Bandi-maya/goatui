"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryBridlesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bridle sizes with stock and the count on order. */
  sizes: SaddleryBridle[];
}

export interface SaddleryBridle {
  id: string;
  /** Size as written, such as Cob. */
  label: string;
  /** Bridles in stock. */
  stock: number;
  /** Bridles on order. */
  ordered: number;
}

/** A bridle sizes row. A line for each size with two pills, the count in stock solid and the count on order as an outline with the word ordered, and a line in words (Bridles 3 sizes, 9 in stock, 4 ordered). Counts are props from the counter, display only, nothing is advised. */
const SaddleryBridlesRow = React.forwardRef<HTMLDivElement, SaddleryBridlesRowProps>(({ sizes, className, ...props }, ref) => {
  const stock = sizes.reduce((a, s) => a + s.stock, 0);
  const ordered = sizes.reduce((a, s) => a + s.ordered, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums">{sizes.map((s) => (<li key={s.id} className="flex items-center gap-2 text-foreground"><span className="w-14 shrink-0">{s.label}</span><span className="rounded-md border-2 border-foreground bg-foreground px-2 py-0.5 text-background">{`${s.stock} in stock`}</span><span className="rounded-md border-2 border-foreground bg-card px-2 py-0.5">{`${s.ordered} ordered`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sizes.length === 0 ? "Bridles none listed" : `Bridles ${sizes.length} ${sizes.length === 1 ? "size" : "sizes"}, ${stock} in stock, ${ordered} ordered`}</p>
    </div>
  );
});
SaddleryBridlesRow.displayName = "SaddleryBridlesRow";

export { SaddleryBridlesRow };
