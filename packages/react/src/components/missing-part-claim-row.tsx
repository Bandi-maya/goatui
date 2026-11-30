"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PartClaimStatus = "received" | "checking" | "shipping" | "closed";

export interface MissingPartClaimRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Order reference. */
  order: string;
  /** Missing part name. */
  part: string;
  /** Part number from the instructions. */
  partNo?: string;
  /** Claim status, set by the parent. */
  status: PartClaimStatus;
  /** Ship date text, shown while shipping. */
  ships?: string;
  /** Called when View claim is pressed. */
  onOpen?: () => void;
}

const PS: PartClaimStatus[] = ["received", "checking", "shipping", "closed"];
const PW: Record<PartClaimStatus, string> = { received: "Claim received", checking: "Checking stock", shipping: "Part shipping", closed: "Claim closed" };

/** An order part missing claim row. Order, part and part number, the claim status in words with a four step track (Claim received, Checking stock, Part shipping, Claim closed), a ship date text and a View claim button. The status is set by the parent. */
const MissingPartClaimRow = React.forwardRef<HTMLDivElement, MissingPartClaimRowProps>(({ order, part, partNo, status, ships, onOpen, className, ...props }, ref) => {
  const at = PS.indexOf(status);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", status === "closed" ? "border-success" : status === "shipping" ? "border-primary" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <div className="min-w-0"><p className="break-words text-sm font-semibold text-foreground">{part}</p><p className="font-mono text-xs text-muted-foreground">{order}{partNo ? `, part ${partNo}` : ""}</p></div>
        {onOpen && <button type="button" onClick={onOpen} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">View claim</button>}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{PW[status]}{status === "shipping" && ships ? `, ships ${ships}` : ""}</p>
      <ol className="mt-1.5 flex flex-wrap gap-1">
        {PS.map((s, i) => <li key={s} aria-current={i === at ? "step" : undefined} className={cn("inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs", i === at ? "border-foreground font-semibold text-foreground" : "border-border text-muted-foreground")}>{i < at && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{PW[s]}{i < at ? ", done" : ""}</li>)}
      </ol>
    </div>
  );
});
MissingPartClaimRow.displayName = "MissingPartClaimRow";

export { MissingPartClaimRow };
