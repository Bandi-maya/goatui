"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OpticReadyItem {
  id: string;
  /** Item, for example Frames. */
  name: string;
  /** True once the shop has it ready. */
  ready: boolean;
  /** Note, for example Lenses are being cut. */
  note?: string;
}

export interface OpticReadyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Order as written, for example Order GL-3319. */
  order: string;
  /** Items in the order. */
  items: OpticReadyItem[];
  /** Shop and hours as written. */
  shop?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A collection ready row. The order, each item with Ready or Not ready in words and a mark, the shop and hours, and a line that counts the items ready. All items ready turns the frame to the success token and the line to Ready to collect. Readiness is supplied by the parent. */
const OpticReadyRow = React.forwardRef<HTMLDivElement, OpticReadyRowProps>(({ order, items, shop, className, ...props }, ref) => {
  const n = items.filter((i) => i.ready).length;
  const all = items.length > 0 && n === items.length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[all ? "success" : "plain"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{order}</p>
      {shop && <p className="text-xs text-muted-foreground">{shop}</p>}
      <ul className="mt-2 flex flex-col gap-1">
        {items.map((i) => (
          <li key={i.id} className="flex flex-wrap items-center justify-between gap-x-3 text-sm text-foreground">
            <span>{i.name}{i.note && <span className="block text-xs text-muted-foreground">{i.note}</span>}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold"><span aria-hidden className={cn("flex h-4 w-4 items-center justify-center rounded-full border-2", i.ready ? "border-foreground bg-foreground text-background" : "border-border")}>{i.ready && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>{i.ready ? "Ready" : "Not ready"}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{all ? "Ready to collect" : `${n} of ${items.length} items ready`}</p>
    </div>
  );
});
OpticReadyRow.displayName = "OpticReadyRow";

export { OpticReadyRow };
