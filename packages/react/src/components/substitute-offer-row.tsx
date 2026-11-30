"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SubstituteDecision = "pending" | "accepted" | "declined";

export interface SubstituteOfferRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue"> {
  /** Brand medicine name. */
  brand: string;
  /** Generic medicine name. */
  generic: string;
  /** Brand price in whole currency units. */
  brandPrice: number;
  /** Generic price in whole currency units. */
  genericPrice: number;
  /** Currency symbol. */
  currency?: string;
  /** Controlled decision. */
  decision?: SubstituteDecision;
  /** Initial decision when uncontrolled. */
  defaultDecision?: SubstituteDecision;
  /** Called when a decision is made. */
  onDecisionChange?: (decision: SubstituteDecision) => void;
}

/** A generic substitute offer row. The brand and generic names with both prices, the saving written out, a fixed line that says the pharmacist can confirm the match, and Switch to generic and Keep brand buttons. A decision is written out and the buttons go away. Controlled or uncontrolled. */
const SubstituteOfferRow = React.forwardRef<HTMLDivElement, SubstituteOfferRowProps>(({ brand, generic, brandPrice, genericPrice, currency = "$", decision, defaultDecision = "pending", onDecisionChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<SubstituteDecision>(defaultDecision);
  const d = decision ?? inner;
  const set = (n: SubstituteDecision) => { if (decision === undefined) setInner(n); onDecisionChange?.(n); };
  const save = brandPrice - genericPrice;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", d === "pending" ? "border-foreground" : "border-border", className)} {...props}>
      <div className="grid grid-cols-2 gap-2">
        <div className="min-w-0 rounded-md border-2 border-border p-2"><p className="text-[11px] uppercase tracking-wide text-muted-foreground">Brand</p><p className="break-words text-sm font-semibold text-foreground">{brand}</p><p className="text-sm tabular-nums text-foreground">{currency}{brandPrice}</p></div>
        <div className="min-w-0 rounded-md border-2 border-foreground p-2"><p className="text-[11px] uppercase tracking-wide text-muted-foreground">Generic</p><p className="break-words text-sm font-semibold text-foreground">{generic}</p><p className="text-sm font-bold tabular-nums text-foreground">{currency}{genericPrice}</p></div>
      </div>
      <p className="mt-2 text-xs font-semibold text-foreground">{save > 0 ? `You would save ${currency}${save}` : save < 0 ? `Costs ${currency}${-save} more` : "Same price"}</p>
      <p className="text-xs text-muted-foreground">Your pharmacist can confirm it is the same active ingredient.</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {d === "pending" ? (<><button type="button" onClick={() => set("accepted")} className="min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-xs font-semibold text-background transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Switch to generic</button><button type="button" onClick={() => set("declined")} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Keep brand</button></>) : (<p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d === "accepted" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{d === "accepted" ? "Switched to generic" : "Keeping the brand"}</p>)}
      </div>
    </div>
  );
});
SubstituteOfferRow.displayName = "SubstituteOfferRow";

export { SubstituteOfferRow };
