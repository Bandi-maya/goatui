"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandSeasonRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Flower as written. */
  name: string;
  /** Months the grower lists the flower in season, from 1 to 12. */
  months: number[];
  /** Month of the event, from 1 to 12. */
  eventMonth: number;
}

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A flower season row. Twelve month cells, solid for months in season with a ring on the month of the event, and the state in words (Peony, event in Jun, in season, or out of season). The frame turns to the warning token when out of season. Months are props from the grower, nothing is advised. */
const GarlandSeasonRow = React.forwardRef<HTMLDivElement, GarlandSeasonRowProps>(({ name, months, eventMonth, className, ...props }, ref) => {
  const ok = months.includes(eventMonth);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ok ? "plain" : "warning"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{name}</p>
      <div aria-hidden className="mt-2 flex gap-0.5">{MON.map((m, i) => <span key={m} className={cn("flex h-6 flex-1 items-center justify-center rounded-md border-2 text-[10px] font-semibold", months.includes(i + 1) ? "border-foreground bg-foreground text-background" : "border-dashed border-border text-muted-foreground", i + 1 === eventMonth && "ring-2 ring-foreground ring-offset-2 ring-offset-card")}>{m[0]}</span>)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`${name}, event in ${MON[eventMonth - 1] ?? eventMonth}, ${ok ? "in season" : "out of season"}`}</p>
    </div>
  );
});
GarlandSeasonRow.displayName = "GarlandSeasonRow";

export { GarlandSeasonRow };
