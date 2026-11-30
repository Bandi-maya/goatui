"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopGapsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items out or running low. */
  items: TuckshopGap[];
}

export interface TuckshopGap {
  id: string;
  /** Item as written. */
  label: string;
  /** Units left on the shelf. */
  left: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A shelf gaps row. A chip for each item, dashed with the word out when none are left and solid with the count left when some are, and a line in words (Gaps 3 items, 1 out, 2 low). Counts are props from the desk, nothing is advised. */
const TuckshopGapsRow = React.forwardRef<HTMLDivElement, TuckshopGapsRowProps>(({ items, className, ...props }, ref) => {
  const out = items.filter((i) => i.left <= 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{items.map((i) => (<li key={i.id} className={cn("flex items-center gap-1.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold tabular-nums", i.left <= 0 ? "border-dashed text-foreground" : "bg-foreground text-background")}>{i.left <= 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}<span>{i.label}</span><span>{i.left <= 0 ? "out" : `${i.left} left`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{items.length === 0 ? "Gaps none listed" : `Gaps ${plural(items.length, "item")}, ${out} out, ${items.length - out} low`}</p>
    </div>
  );
});
TuckshopGapsRow.displayName = "TuckshopGapsRow";

export { TuckshopGapsRow };
