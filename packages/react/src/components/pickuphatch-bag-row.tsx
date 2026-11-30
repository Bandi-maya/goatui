"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchBagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items on the order. */
  items: PickuphatchItem[];
}

export interface PickuphatchItem {
  id: string;
  /** Item as written. */
  label: string;
  /** Whether the item is packed. */
  packed: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** An order bag row. One line per item with a tick when packed and a ring when not yet, and a line in words (3 of 4 items packed, or All 4 items packed). States are props from the hatch, nothing is advised. */
const PickuphatchBagRow = React.forwardRef<HTMLDivElement, PickuphatchBagRowProps>(({ items, className, ...props }, ref) => {
  const n = items.filter((c) => c.packed).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{items.map((c) => (<li key={c.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", c.packed ? "border-foreground" : "border-dashed border-border")}>{c.packed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{`${c.label}, ${c.packed ? "packed" : "not packed"}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === items.length ? `All ${plural(items.length, "item")} packed` : `${n} of ${plural(items.length, "item")} packed`}</p>
    </div>
  );
});
PickuphatchBagRow.displayName = "PickuphatchBagRow";

export { PickuphatchBagRow };
