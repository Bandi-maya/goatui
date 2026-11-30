"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampYardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Yards at the centre. */
  yards: DaycampYard[];
}

export interface DaycampYard {
  id: string;
  /** Yard as written. */
  label: string;
  /** Dogs in the yard now. */
  dogs: number;
  /** Dogs the yard holds. */
  capacity: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A yard fill row. One bar per yard filled to the dogs in it against its capacity, with a dashed outline and a cross when full, and a line in words (Busiest: Back yard, 9 of 10, or 1 yard full). Counts are props from the desk, nothing is moved. */
const DaycampYardRow = React.forwardRef<HTMLDivElement, DaycampYardRowProps>(({ yards, className, ...props }, ref) => {
  const full = yards.filter((y) => y.dogs >= y.capacity).length;
  const busy = yards.reduce<DaycampYard | undefined>((a, y) => (!a || y.dogs / y.capacity > a.dogs / a.capacity ? y : a), undefined);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-col gap-2">{yards.map((y) => { const f = y.dogs >= y.capacity; return (
        <div key={y.id} className="flex items-center gap-3"><span className="w-20 shrink-0 text-xs font-semibold text-foreground">{y.label}</span><span className={cn("relative h-3 flex-1 rounded-md border-2 border-foreground bg-card", f && "border-dashed")}><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${Math.min(100, (y.dogs / Math.max(y.capacity, 1)) * 100)}%` }} /></span><span className="inline-flex w-12 shrink-0 items-center gap-1 text-xs text-muted-foreground">{f ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{`${y.dogs}/${y.capacity}`}</span></div>); })}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{full > 0 ? `${plural(full, "yard")} full` : busy ? `Busiest: ${busy.label}, ${busy.dogs} of ${busy.capacity}` : "No yards"}</p>
    </div>
  );
});
DaycampYardRow.displayName = "DaycampYardRow";

export { DaycampYardRow };
