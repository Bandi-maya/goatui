"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ClaimStatus = "received" | "searching" | "found" | "closed";

export interface MissingItemClaimRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Claim reference. */
  claim: string;
  /** Item missing, for example Blue wool scarf. */
  item: string;
  /** Claim status, set by the parent. */
  status: ClaimStatus;
  /** Staff note. */
  note?: string;
  /** Called when View claim is pressed. */
  onOpen?: () => void;
}

const CS: Record<ClaimStatus, { word: string; frame: string }> = {
  received: { word: "Claim received", frame: "border-border" },
  searching: { word: "Searching", frame: "border-warning" },
  found: { word: "Item found", frame: "border-success" },
  closed: { word: "Claim closed", frame: "border-border" },
};

/** A missing item claim status row. Claim reference and item, the status in words (Claim received, Searching, Item found, Claim closed) with a frame from the plain, warning and success tokens, an optional staff note and a View claim button. The status comes from the parent. */
const MissingItemClaimRow = React.forwardRef<HTMLDivElement, MissingItemClaimRowProps>(({ claim, item, status, note, onOpen, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", CS[status].frame, className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p className="text-xs text-muted-foreground"><span className="font-mono">{claim}</span></p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{status === "found" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{CS[status].word}</p>{note && <p className="text-xs text-muted-foreground">{note}</p>}</div>
    {onOpen && <button type="button" onClick={onOpen} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">View claim</button>}
  </div>
));
MissingItemClaimRow.displayName = "MissingItemClaimRow";

export { MissingItemClaimRow };
