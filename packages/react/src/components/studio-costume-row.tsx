"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type StudioCostumeState = "notOrdered" | "ordered" | "arrived";

export interface StudioCostumeItem {
  id: string;
  /** Item, for example Tunic. */
  name: string;
  /** Size as written. */
  size?: string;
  /** Price. */
  price: number;
  /** Order state, set by the studio. */
  state: StudioCostumeState;
}

export interface StudioCostumeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Costume items. */
  items: StudioCostumeItem[];
  /** Order deadline as written. */
  deadline?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const COSTUME: Record<StudioCostumeState, string> = { notOrdered: "Not ordered", ordered: "Ordered", arrived: "Arrived" };

/** A costume order row. Each item with its size and price and the state in words (Not ordered, Ordered, Arrived) with a mark (empty ring, half filled, tick), a deadline line, and a line that counts the items arrived and totals the order. States are set by the studio, nothing is ordered here. */
const StudioCostumeRow = React.forwardRef<HTMLDivElement, StudioCostumeRowProps>(({ items, deadline, currency = "$", className, ...props }, ref) => {
  const got = items.filter((i) => i.state === "arrived").length;
  const total = items.reduce((s, i) => s + i.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      {deadline && <p className="mb-2 text-xs text-muted-foreground">Order deadline {deadline}</p>}
      <ul className="flex flex-col gap-2">
        {items.map((i) => (
          <li key={i.id} className="flex items-center gap-3">
            <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2", i.state === "arrived" ? "border-foreground bg-foreground text-background" : i.state === "ordered" ? "border-primary bg-primary" : "border-border bg-card")}>{i.state === "arrived" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            <span className="min-w-0 flex-1 text-sm text-foreground">{i.name}{i.size ? `, size ${i.size}` : ""}<span className="block text-xs text-muted-foreground">{COSTUME[i.state]}</span></span>
            <span className="text-xs text-foreground">{money(i.price, currency)}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{got} of {items.length} items arrived, {money(total, currency)} in all</p>
    </div>
  );
});
StudioCostumeRow.displayName = "StudioCostumeRow";

export { StudioCostumeRow };
