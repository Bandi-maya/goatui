"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BagStage = "tagged" | "washing" | "pressing" | "ready";

export interface BagTagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tag number. */
  tag: string;
  /** Customer name. */
  customer: string;
  /** Items in the bag. */
  items: number;
  /** Current stage, set by the parent. */
  stage: BagStage;
}

const BS: BagStage[] = ["tagged", "washing", "pressing", "ready"];
const BW: Record<BagStage, string> = { tagged: "Tagged", washing: "Washing", pressing: "Pressing", ready: "Ready" };

/** A bag tag number row. The tag number in mono type, customer and item count, a four step track (Tagged, Washing, Pressing, Ready) with a mark per done step and the current stage in words, framed with the success token when ready. */
const BagTagRow = React.forwardRef<HTMLDivElement, BagTagRowProps>(({ tag, customer, items, stage, className, ...props }, ref) => {
  const at = BS.indexOf(stage);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", stage === "ready" ? "border-success" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="font-mono text-sm font-semibold text-foreground">{tag}</p><p role="status" className="text-xs font-semibold text-foreground">{BW[stage]}</p></div>
      <p className="text-xs text-muted-foreground">{customer}, {items} {items === 1 ? "item" : "items"}</p>
      <ol className="mt-1.5 flex flex-wrap gap-1">
        {BS.map((s, i) => (
          <li key={s} aria-current={i === at ? "step" : undefined} className={cn("inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs", i === at ? "border-foreground font-semibold text-foreground" : "border-border text-muted-foreground")}>{i < at && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{BW[s]}{i < at ? ", done" : ""}</li>
        ))}
      </ol>
    </div>
  );
});
BagTagRow.displayName = "BagTagRow";

export { BagTagRow };
