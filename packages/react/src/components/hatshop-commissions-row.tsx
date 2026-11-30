"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopCommissionsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hat orders with their state. */
  orders: HatshopOrder[];
}

export interface HatshopOrder {
  id: string;
  /** Customer as written. */
  label: string;
  /** Where the hat is in the workshop. */
  state: "blocking" | "trimming" | "ready";
}

/** A hat commissions row. Three columns for blocking, trimming and ready, each with its count and the order names under it, and a line in words (Commissions 5, 2 blocking, 2 trimming, 1 ready). States are props from the desk, nothing is advised. */
const HatshopCommissionsRow = React.forwardRef<HTMLDivElement, HatshopCommissionsRowProps>(({ orders, className, ...props }, ref) => {
  const cols: HatshopOrder["state"][] = ["blocking", "trimming", "ready"];
  const c = (k: HatshopOrder["state"]) => orders.filter((o) => o.state === k);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="grid grid-cols-3 gap-1.5">{cols.map((k) => (<div key={k} className={cn("rounded-md border-2 p-1.5 text-xs font-semibold text-foreground", k === "ready" ? "border-foreground bg-foreground text-card" : k === "trimming" ? "border-foreground" : "border-dashed border-foreground")}><p className="font-bold">{`${k} ${c(k).length}`}</p><ul>{c(k).map((o) => (<li key={o.id}>{o.label}</li>))}</ul></div>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Commissions ${orders.length}, ${c("blocking").length} blocking, ${c("trimming").length} trimming, ${c("ready").length} ready`}</p>
    </div>
  );
});
HatshopCommissionsRow.displayName = "HatshopCommissionsRow";

export { HatshopCommissionsRow };
