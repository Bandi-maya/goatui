"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrumbShift {
  id: string;
  /** Day as written, for example Mon. */
  day: string;
  /** Baker as written. Leave out when nobody is on. */
  baker?: string;
  /** Start time as written. */
  start?: string;
  /** End time as written. */
  end?: string;
}

export interface CrumbRotaRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shifts for the week. */
  shifts: CrumbShift[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A baker rota row. Each day with the baker and the hours (Mon, Aiko, 04:00 to 11:00), or Nobody on with a dashed outline and a cross. A line counts the covered days (5 of 7 days covered). Shifts are props from the bakery's rota, nothing is arranged. */
const CrumbRotaRow = React.forwardRef<HTMLDivElement, CrumbRotaRowProps>(({ shifts, className, ...props }, ref) => {
  const n = shifts.filter((s) => s.baker).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {shifts.map((s) => (
          <li key={s.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", s.baker ? "border-border" : "border-dashed border-border text-muted-foreground")}><span className="text-sm font-semibold">{s.day}</span><span className="inline-flex items-center gap-1 font-semibold">{s.baker ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{s.baker ? `${s.baker}${s.start && s.end ? `, ${s.start} to ${s.end}` : ""}` : "Nobody on"}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {plural(shifts.length, "day")} covered</p>
    </div>
  );
});
CrumbRotaRow.displayName = "CrumbRotaRow";

export { CrumbRotaRow };
