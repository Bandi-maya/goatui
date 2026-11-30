"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleMeetsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Meeting dates in the month with their state. */
  dates: KnitcircleDate[];
}

export interface KnitcircleDate {
  id: string;
  /** Date as written, such as 6 Mar. */
  label: string;
  /** State of the meeting. */
  state: "held" | "planned" | "cancelled";
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A meetings month row. A tile for each date with the label and the word held, planned or cancelled, solid when held, an outline when planned and a cross when cancelled, and a line in words (Meets 4 dates, 2 held, 1 planned, 1 cancelled). States are props from the desk, nothing is advised. */
const KnitcircleMeetsRow = React.forwardRef<HTMLDivElement, KnitcircleMeetsRowProps>(({ dates, className, ...props }, ref) => {
  const c = (s: KnitcircleDate["state"]) => dates.filter((d) => d.state === s).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{dates.map((d) => (<li key={d.id} className={cn("flex w-20 flex-col items-center gap-0.5 rounded-md border-2 border-foreground py-1.5 text-xs font-bold", d.state === "held" ? "bg-foreground text-background" : "bg-card text-foreground")}><span>{d.label}</span><span className="flex items-center gap-1 text-[10px] font-semibold">{d.state === "cancelled" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{d.state}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{dates.length === 0 ? "Meets none listed" : `Meets ${plural(dates.length, "date")}, ${c("held")} held, ${c("planned")} planned, ${c("cancelled")} cancelled`}</p>
    </div>
  );
});
KnitcircleMeetsRow.displayName = "KnitcircleMeetsRow";

export { KnitcircleMeetsRow };
