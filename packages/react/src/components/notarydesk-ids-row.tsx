"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskIdsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** ID items asked for. */
  items: NotarydeskItem[];
}

export interface NotarydeskItem {
  id: string;
  /** Item as written. */
  label: string;
  /** Whether the item has been seen. */
  seen: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** An ID items row. One line per item with a tick when seen and a ring when not yet, and a line in words (2 of 3 ID items seen, or All 3 ID items seen). States are props from the desk, nothing is advised. */
const NotarydeskIdsRow = React.forwardRef<HTMLDivElement, NotarydeskIdsRowProps>(({ items, className, ...props }, ref) => {
  const n = items.filter((c) => c.seen).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-wrap gap-1">{items.map((c) => (<li key={c.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", c.seen ? "border-foreground" : "border-dashed border-border")}>{c.seen ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{`${c.label}, ${c.seen ? "seen" : "not seen"}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === items.length ? `All ${plural(items.length, "ID item")} seen` : `${n} of ${plural(items.length, "ID item")} seen`}</p>
    </div>
  );
});
NotarydeskIdsRow.displayName = "NotarydeskIdsRow";

export { NotarydeskIdsRow };
