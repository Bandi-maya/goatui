"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserBridalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Members of the party with whether their hair is done. */
  party: HairdresserBridal[];
}

export interface HairdresserBridal {
  id: string;
  /** Member as written. */
  label: string;
  /** True when the hair is done. */
  done: boolean;
}

/** A bridal party row. A round name tile for each member, ticked and solid when done and an outline with the word waiting when not, and a line in words (Bridal 4 of 6 done). States are props from the desk, nothing is advised. */
const HairdresserBridalRow = React.forwardRef<HTMLDivElement, HairdresserBridalRowProps>(({ party, className, ...props }, ref) => {
  const n = party.filter((p) => p.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{party.map((p) => (<li key={p.id} className="flex flex-col items-center gap-0.5 text-xs font-bold text-foreground"><span className={cn("flex h-9 w-9 items-center justify-center rounded-full border-2 border-foreground", p.done ? "bg-foreground text-background" : "bg-card")}>{p.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : p.label.slice(0, 1)}</span><span>{p.label}</span><span className="font-semibold">{p.done ? "done" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{party.length === 0 ? "Bridal none listed" : `Bridal ${n} of ${party.length} done`}</p>
    </div>
  );
});
HairdresserBridalRow.displayName = "HairdresserBridalRow";

export { HairdresserBridalRow };
