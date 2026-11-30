"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerSizesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Candles in stock by weight size. */
  sizes: CandlemakerSize[];
}

export interface CandlemakerSize {
  id: string;
  /** Weight size as written. */
  label: string;
  /** Candles in stock. */
  count: number;
}

/** A candle sizes row. A column rising from a base line for each weight size, tall as its count, with the count over it and the size under it, and a line in words (Sizes 100 g 40, 200 g 25, 300 g 10, 75 in all). Counts are props from the desk, nothing is advised. */
const CandlemakerSizesRow = React.forwardRef<HTMLDivElement, CandlemakerSizesRowProps>(({ sizes, className, ...props }, ref) => {
  const total = sizes.reduce((a, s) => a + s.count, 0);
  const top = Math.max(1, ...sizes.map((s) => s.count));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 border-b-4 border-foreground">{sizes.map((s) => (<li key={s.id} className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><span>{s.count}</span><span className="block w-5 rounded-t-md bg-foreground" style={{ height: `${4 + (s.count / top) * 36}px` }} /></li>))}</ul>
      <ul aria-hidden className="mt-1 flex justify-around gap-2 text-xs font-semibold text-muted-foreground">{sizes.map((s) => (<li key={s.id}>{s.label}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sizes.length === 0 ? "Sizes none in stock" : `Sizes ${sizes.map((s) => `${s.label} ${s.count}`).join(", ")}, ${total} in all`}</p>
    </div>
  );
});
CandlemakerSizesRow.displayName = "CandlemakerSizesRow";

export { CandlemakerSizesRow };
