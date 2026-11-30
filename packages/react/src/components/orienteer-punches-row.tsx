"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerPunchesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Controls on the course in order. */
  controls: OrienteerControl[];
}

export interface OrienteerControl {
  id: string;
  /** Control code as written. */
  code: string;
  /** Whether the control is punched on the card. */
  punched: boolean;
}
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A card punches row. A numbered flag circle for each control in order, solid when punched and dashed with a cross when missed, with the code under it, and a line in words (Punches 4 of 6 controls, missed 31 and 45, or Punches all 6 controls). The frame turns to the warning token when any is missed. States are props from the tent, nothing is advised. */
const OrienteerPunchesRow = React.forwardRef<HTMLDivElement, OrienteerPunchesRowProps>(({ controls, className, ...props }, ref) => {
  const miss = controls.filter((c) => !c.punched);
  const n = controls.length - miss.length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[miss.length ? "warning" : "plain"], className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-2">{controls.map((c, i) => (<li key={c.id} className="flex flex-col items-center gap-0.5 text-xs font-bold text-foreground"><span className={cn("inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-foreground", c.punched ? "bg-foreground text-card" : "border-dashed")}>{c.punched ? i + 1 : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}</span><span>{c.code}</span></li>))}</ol>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{miss.length ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{miss.length === 0 ? `Punches all ${controls.length} controls` : `Punches ${n} of ${controls.length} controls, missed ${miss.map((c) => c.code).join(" and ")}`}</p>
    </div>
  );
});
OrienteerPunchesRow.displayName = "OrienteerPunchesRow";

export { OrienteerPunchesRow };
