"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type GarlandCentre = "tall" | "low" | "none";

export interface GarlandTable {
  id: string;
  /** Table as written. */
  name: string;
  /** Centrepiece on the table: tall, low or none. */
  centre: GarlandCentre;
}

export interface GarlandTableRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tables and their centrepieces. */
  tables: GarlandTable[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

const WORD = { tall: "Tall", low: "Low", none: "None" } as const;

/** A centrepieces row. Each table with its centrepiece in words (Tall, Low, None), solid when it has one and dashed when it has none, and a line counting them (2 of 3 tables have a centrepiece). Tables are props from the plan, nothing is assigned. */
const GarlandTableRow = React.forwardRef<HTMLDivElement, GarlandTableRowProps>(({ tables, className, ...props }, ref) => {
  const n = tables.filter((t) => t.centre !== "none").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {tables.map((t) => <li key={t.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", t.centre === "none" ? "border-dashed border-border text-muted-foreground" : "border-foreground")}><span className="text-sm font-semibold">{t.name}</span><span className="inline-flex items-center gap-1 font-semibold">{t.centre !== "none" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{WORD[t.centre]}</span></li>)}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {plural(tables.length, "table")} have a centrepiece</p>
    </div>
  );
});
GarlandTableRow.displayName = "GarlandTableRow";

export { GarlandTableRow };
