"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PickupState = "preparing" | "ready" | "collected";

export interface PickupReadyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Medicine name text. */
  medicine: string;
  /** Pharmacy name and branch. */
  store: string;
  /** Pickup state. */
  state: PickupState;
  /** Pickup code to show at the counter. */
  code: string;
  /** Held until text, for example Fri 6 Dec. */
  heldUntil?: string;
  /** Called when Mark as collected is pressed. */
  onCollected?: () => void;
}

/** A prescription ready pickup row. Medicine and pharmacy, a state in words (Being prepared, Ready to collect, Collected), the pickup code in large type while it is ready and a Mark as collected button. */
const PickupReadyRow = React.forwardRef<HTMLDivElement, PickupReadyRowProps>(({ medicine, store, state, code, heldUntil, onCollected, className, ...props }, ref) => {
  const word = state === "ready" ? "Ready to collect" : state === "preparing" ? "Being prepared" : "Collected";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", state === "ready" ? "border-foreground" : state === "preparing" ? "border-dashed border-border" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0"><p className="break-words text-sm font-semibold text-foreground">{medicine}</p><p className="text-xs text-muted-foreground">{store}</p></div>
        <p role="status" className={cn("inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", state === "ready" ? "border-foreground bg-foreground text-background" : state === "preparing" ? "border-dashed border-foreground text-foreground" : "border-border bg-muted text-foreground")}>{state === "collected" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p>
      </div>
      {state === "ready" && (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div><p className="text-[11px] uppercase tracking-wide text-muted-foreground">Pickup code</p><p className="font-mono text-xl font-bold tracking-widest text-foreground">{code}</p>{heldUntil && <p className="text-xs text-muted-foreground">Held until {heldUntil}</p>}</div>
          <button type="button" onClick={onCollected} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Mark as collected</button>
        </div>
      )}
    </div>
  );
});
PickupReadyRow.displayName = "PickupReadyRow";

export { PickupReadyRow };
