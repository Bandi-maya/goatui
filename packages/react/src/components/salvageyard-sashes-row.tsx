"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardSashesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sash windows with their state. */
  sashes: SalvageyardSash[];
}

export interface SalvageyardSash {
  id: string;
  /** Window as written. */
  label: string;
  /** State at the counter. */
  state: "free" | "held" | "sold";
}

/** A sash windows row. A cell for each window with its name and the state as a word with a mark, solid when free, ringed when held and crossed when sold, and a line in words (Sashes 6 listed, 3 free, 2 held, 1 sold). States are props from the desk, nothing is advised. */
const SalvageyardSashesRow = React.forwardRef<HTMLDivElement, SalvageyardSashesRowProps>(({ sashes, className, ...props }, ref) => {
  const c = (k: SalvageyardSash["state"]) => sashes.filter((s) => s.state === k).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="grid grid-cols-2 gap-1.5">{sashes.map((s) => (<li key={s.id} className={cn("flex items-center justify-between gap-1 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", s.state === "held" ? "border-dashed border-foreground" : s.state === "sold" ? "border-border" : "border-foreground")}><span>{s.label}</span><span className="inline-flex items-center gap-1">{s.state === "free" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : s.state === "held" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{s.state}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sashes ${sashes.length} listed, ${c("free")} free, ${c("held")} held, ${c("sold")} sold`}</p>
    </div>
  );
});
SalvageyardSashesRow.displayName = "SalvageyardSashesRow";

export { SalvageyardSashesRow };
