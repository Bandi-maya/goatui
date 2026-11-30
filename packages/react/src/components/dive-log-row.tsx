"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiveLogEntry {
  id: string;
  /** Date text. */
  date: string;
  site: string;
  /** Depth in metres. */
  depth: number;
  /** Time in minutes. */
  minutes: number;
  /** Whether a guide has signed the entry. */
  signed?: boolean;
}

export interface DiveLogRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Recent logged dives, newest first. */
  entries: DiveLogEntry[];
  /** Dives logged before these entries. Defaults to 0. */
  before?: number;
}

/** A dive log row. The total dives logged (the entries plus the earlier dives), the deepest depth of the entries given, and each entry with date, site, depth and time, Signed or Not signed in words with a mark. Entries are props. */
const DiveLogRow = React.forwardRef<HTMLDivElement, DiveLogRowProps>(({ entries, before = 0, className, ...props }, ref) => {
  const total = before + entries.length;
  const deepest = entries.length ? Math.max(...entries.map((e) => e.depth)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p role="status" className="text-sm font-semibold text-foreground">{total} {total === 1 ? "dive" : "dives"} logged{entries.length > 0 ? `, deepest ${deepest} m in these` : ""}</p>
      <ul className="mt-1 flex flex-col gap-2">
        {entries.map((e) => (
          <li key={e.id} className="flex items-start justify-between gap-2 text-xs"><span className="min-w-0"><span className="block break-words font-semibold text-foreground">{e.date}, {e.site}</span><span className="text-muted-foreground">{e.depth} m, {e.minutes} min</span></span><span className="inline-flex shrink-0 items-center gap-1 font-semibold text-foreground">{e.signed && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{e.signed ? "Signed" : "Not signed"}</span></li>
        ))}
      </ul>
    </div>
  );
});
DiveLogRow.displayName = "DiveLogRow";

export { DiveLogRow };
