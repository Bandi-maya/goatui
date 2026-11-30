"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type MatchLevel = "strong" | "possible" | "weak";
export type MatchDecision = "pending" | "mine" | "not-mine";

export interface FoundMatchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Found item description. */
  item: string;
  /** Where it was handed in. */
  foundAt: string;
  /** Match level, worked out by the parent. */
  level: MatchLevel;
  /** Controlled decision. */
  decision?: MatchDecision;
  /** Initial decision when uncontrolled. */
  defaultDecision?: MatchDecision;
  /** Called with the decision. */
  onDecisionChange?: (decision: MatchDecision) => void;
}

const LV: Record<MatchLevel, string> = { strong: "Strong match", possible: "Possible match", weak: "Weak match" };

/** A found item match suggestion row. The found item and where it was handed in, the level in words (Strong match, Possible match, Weak match), and This is mine and Not mine buttons. The decision is written out (You said this is yours, You said this is not yours). Controlled or uncontrolled. */
const FoundMatchRow = React.forwardRef<HTMLDivElement, FoundMatchRowProps>(({ item, foundAt, level, decision, defaultDecision = "pending", onDecisionChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<MatchDecision>(defaultDecision);
  const cur = decision ?? inner;
  const set = (d: MatchDecision) => { if (decision === undefined) setInner(d); onDecisionChange?.(d); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", cur === "mine" ? "border-primary" : cur === "not-mine" ? "border-dashed border-border" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p className="text-xs font-semibold text-foreground">{LV[level]}</p></div>
      <p className="break-words text-xs text-muted-foreground">Handed in at {foundAt}</p>
      <p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{cur === "mine" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{cur === "mine" ? "You said this is yours" : cur === "not-mine" ? "You said this is not yours" : "Waiting for your answer"}</p>
      <div className="mt-2 flex gap-2"><button type="button" aria-pressed={cur === "mine"} onClick={() => set("mine")} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">This is mine</button><button type="button" aria-pressed={cur === "not-mine"} onClick={() => set("not-mine")} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Not mine</button></div>
    </div>
  );
});
FoundMatchRow.displayName = "FoundMatchRow";

export { FoundMatchRow };
