"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MedicineDay {
  /** Short day label, for example Mon. */
  label: string;
  /** Doses planned that day. */
  doses: number;
  /** Doses taken that day. */
  taken: number;
  /** Whether the day has not happened yet. */
  future?: boolean;
}

export interface MedicineDayStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Seven days of doses. */
  days: MedicineDay[];
}

/** A medicine schedule day strip. One cell per day with taken over planned doses written in it. A full day is solid with a tick, a day with missed doses is dashed, a future day is hollow. A line counts the doses taken and missed so far. */
const MedicineDayStrip = React.forwardRef<HTMLDivElement, MedicineDayStripProps>(({ days, className, ...props }, ref) => {
  const past = days.filter((d) => !d.future);
  const taken = past.reduce((a, d) => a + d.taken, 0);
  const planned = past.reduce((a, d) => a + d.doses, 0);
  const missed = planned - taken;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <ul className="flex gap-1.5">
        {days.map((d) => {
          const full = !d.future && d.taken >= d.doses;
          const state = d.future ? "not yet" : full ? "all taken" : `${d.doses - d.taken} missed`;
          return (
            <li key={d.label} aria-label={`${d.label}: ${d.taken} of ${d.doses} doses, ${state}`} className={cn("flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-md border-2 px-1 py-1.5 text-center", full ? "border-foreground bg-foreground text-background" : d.future ? "border-border text-muted-foreground" : "border-dashed border-foreground text-foreground")}>
              <span className="text-[11px] font-semibold">{d.label}</span>
              <span className="text-sm font-bold tabular-nums">{d.future ? "-" : `${d.taken}/${d.doses}`}</span>
              <span className="h-3">{full && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-xs font-semibold text-foreground">{taken} of {planned} doses taken{missed > 0 ? `, ${missed} missed` : ", none missed"}</p>
    </div>
  );
});
MedicineDayStrip.displayName = "MedicineDayStrip";

export { MedicineDayStrip };
