"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkCafeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Snack bar orders. */
  orders: IcerinkOrder[];
}

export interface IcerinkOrder {
  id: string;
  /** Order as written. */
  label: string;
  /** Whether the order is ready. */
  ready: boolean;
}

/** A snack bar orders row. One line for each order with the name and ready with a tick or waiting with a ring, and a line in words (Cafe 2 of 4 orders ready, 2 waiting). States are props from the desk, nothing is advised. */
const IcerinkCafeRow = React.forwardRef<HTMLDivElement, IcerinkCafeRowProps>(({ orders, className, ...props }, ref) => {
  const n = orders.filter((o) => o.ready).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{orders.map((o) => (<li key={o.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", o.ready ? "border-foreground" : "border-dashed border-border")}><span>{o.label}</span><span className="inline-flex items-center gap-1">{o.ready ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{o.ready ? "ready" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Cafe ${n} of ${orders.length} orders ready, ${orders.length - n} waiting`}</p>
    </div>
  );
});
IcerinkCafeRow.displayName = "IcerinkCafeRow";

export { IcerinkCafeRow };
