"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ArrowDuty = "on" | "break" | "off";

export interface ArrowOfficer {
  id: string;
  /** Officer name as written. */
  name: string;
  /** Shift as written, for example 10:00 to 14:00. */
  shift: string;
  /** On duty, on a break or off duty, set by the club. */
  duty: ArrowDuty;
  /** True for the officer in charge. */
  lead?: boolean;
}

export interface ArrowOfficerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Range officers rostered for the day. */
  officers: ArrowOfficer[];
}

const DUTY: Record<ArrowDuty, string> = { on: "On duty", break: "On a break", off: "Off duty" };

/** A range officer row. The day's officers with the shift, a Lead tag for the officer in charge, and the duty in words with a mark (On duty with a tick, On a break with a dash, Off duty dashed). A line counts those on duty (1 of 3 on duty). The roster is a prop, nobody is called or assigned. */
const ArrowOfficerRow = React.forwardRef<HTMLDivElement, ArrowOfficerRowProps>(({ officers, className, ...props }, ref) => {
  const on = officers.filter((o) => o.duty === "on").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {officers.map((o) => (
          <li key={o.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1", o.duty === "on" ? "border-foreground" : o.duty === "break" ? "border-border" : "border-dashed border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{o.name}{o.lead && <span className="ml-2 rounded-md border-2 border-primary px-1 text-[10px] font-semibold">Lead</span>}</span><span className="block text-xs text-muted-foreground">{o.shift}</span></span>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-foreground">{o.duty === "on" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : o.duty === "break" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 10h10" /></svg> : null}{DUTY[o.duty]}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{on} of {officers.length} on duty</p>
    </div>
  );
});
ArrowOfficerRow.displayName = "ArrowOfficerRow";

export { ArrowOfficerRow };
