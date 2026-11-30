"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BackorderState = "backordered" | "inbound" | "in-stock";

export interface BackorderEtaRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item name. */
  item: string;
  /** Stock state, set by the parent. */
  state: BackorderState;
  /** Expected date text, for example Wed 15 Oct. */
  eta?: string;
  /** Called when Notify me is pressed. Shows while backordered. */
  onNotify?: () => void;
}

const BW: Record<BackorderState, string> = { backordered: "On backorder", inbound: "On its way to the warehouse", "in-stock": "In stock" };
const BB: Record<BackorderState, string> = { backordered: "border-warning", inbound: "border-primary", "in-stock": "border-success" };

/** A backorder ETA row. Item, the state in words (On backorder, On its way to the warehouse, In stock), the expected date text and a Notify me button while backordered. Frames use the warning, primary and success tokens. */
const BackorderEtaRow = React.forwardRef<HTMLDivElement, BackorderEtaRowProps>(({ item, state, eta, onNotify, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", BB[state], className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p role="status" className="text-xs font-semibold text-foreground">{BW[state]}</p>{eta && state !== "in-stock" && <p className="text-xs text-muted-foreground">Expected {eta}</p>}</div>
    {state === "backordered" && onNotify && <button type="button" onClick={onNotify} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Notify me</button>}
  </div>
));
BackorderEtaRow.displayName = "BackorderEtaRow";

export { BackorderEtaRow };
