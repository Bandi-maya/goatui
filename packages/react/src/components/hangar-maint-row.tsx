"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HangarInspection {
  id: string;
  /** Inspection as written, for example 100 hour check. */
  label: string;
  /** Hours left until it is due, from the school. Zero or less when due. */
  hoursLeft: number;
  /** Hours between inspections. */
  interval: number;
}

export interface HangarMaintRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Aircraft as written, for example N123AB. */
  tail: string;
  /** Inspections on the aircraft. */
  inspections: HangarInspection[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const h2 = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

/** An aircraft inspection row. The registration and each inspection as a meter of hours used since the last one, the hours left in words (18.5 h left of 100 h) and Due with a cross once none are left. A line counts those due (1 of 3 inspections due). Hours are props, nothing is scheduled or cleared for flight. */
const HangarMaintRow = React.forwardRef<HTMLDivElement, HangarMaintRowProps>(({ tail, inspections, className, ...props }, ref) => {
  const due = inspections.filter((i) => i.hoursLeft <= 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", due ? "border-warning" : "border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{tail}</p>
      <ul className="mt-2 flex flex-col gap-2">
        {inspections.map((i) => { const isDue = i.hoursLeft <= 0; const used = i.interval > 0 ? Math.min(100, ((i.interval - Math.max(0, i.hoursLeft)) / i.interval) * 100) : 100; return (
          <li key={i.id}>
            <div className="flex items-center justify-between gap-2 text-xs text-foreground"><span className="font-semibold">{i.label}</span><span className="inline-flex items-center gap-1 font-semibold">{isDue ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{isDue ? "Due" : `${h2(i.hoursLeft)} h left of ${h2(i.interval)} h`}</span></div>
            <div aria-hidden className="mt-1 h-2 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${used}%` }} /></div>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{due} of {plural(inspections.length, "inspection")} due</p>
    </div>
  );
});
HangarMaintRow.displayName = "HangarMaintRow";

export { HangarMaintRow };
