"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskLacesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Laces by pair with the length in centimetres. */
  pairs: KeykioskLace[];
}

export interface KeykioskLace {
  id: string;
  /** Pair as written. */
  label: string;
  /** Lace length in centimetres. */
  cm: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A shoe laces row. A lace line for each pair with a tag at each end, drawn as long as its length with the centimetres at the right, and a line in words (Laces 3 pairs, 90 to 120 cm). Lengths are props from the desk, nothing is advised. */
const KeykioskLacesRow = React.forwardRef<HTMLDivElement, KeykioskLacesRowProps>(({ pairs, className, ...props }, ref) => {
  const top = Math.max(1, ...pairs.map((p) => p.cm));
  const lo = Math.min(...pairs.map((p) => p.cm));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-2">{pairs.map((p) => (<li key={p.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-14 shrink-0 truncate">{p.label}</span><span className="flex flex-1 items-center"><span className="h-3 w-1.5 rounded-md bg-foreground" /><span className="border-t-2 border-foreground" style={{ width: `${(p.cm / top) * 90}%` }} /><span className="h-3 w-1.5 rounded-md bg-foreground" /></span><span className="shrink-0 whitespace-nowrap">{`${p.cm} cm`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{pairs.length === 0 ? "Laces none listed" : `Laces ${plural(pairs.length, "pair")}, ${lo} to ${top} cm`}</p>
    </div>
  );
});
KeykioskLacesRow.displayName = "KeykioskLacesRow";

export { KeykioskLacesRow };
