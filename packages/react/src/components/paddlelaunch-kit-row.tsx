"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddlelaunchKitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Kit items on the launch list. */
  items: PaddlelaunchItem[];
}

export interface PaddlelaunchItem {
  id: string;
  /** Item as written. */
  label: string;
  /** Whether the item is checked. */
  done: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A launch kit row. One line per item with a tick when checked and a ring when not yet, and a line in words (3 of 4 kit items checked, or All 4 kit items checked). States are props from the desk, nothing is advised. */
const PaddlelaunchKitRow = React.forwardRef<HTMLDivElement, PaddlelaunchKitRowProps>(({ items, className, ...props }, ref) => {
  const n = items.filter((c) => c.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{items.map((c) => (<li key={c.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", c.done ? "border-foreground" : "border-dashed border-border")}>{c.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{`${c.label}, ${c.done ? "checked" : "not checked"}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === items.length ? `All ${plural(items.length, "kit item")} checked` : `${n} of ${plural(items.length, "kit item")} checked`}</p>
    </div>
  );
});
PaddlelaunchKitRow.displayName = "PaddlelaunchKitRow";

export { PaddlelaunchKitRow };
