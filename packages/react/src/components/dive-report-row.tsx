"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiveReportStop {
  id: string;
  site: string;
  /** Depth in metres. */
  depth: number;
  /** Time in minutes. */
  minutes: number;
  /** Visibility in metres. */
  visibility?: number;
}

export interface DiveReportRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Trip title. */
  trip: string;
  /** Date text. */
  date: string;
  /** Dives of the trip. */
  stops: DiveReportStop[];
  /** Summary text from the guide. */
  summary?: string;
  /** Controlled added to log state. */
  added?: boolean;
  /** Initial added to log state when uncontrolled. */
  defaultAdded?: boolean;
  /** Called when the trip is added to or removed from the log. */
  onAddedChange?: (added: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A trip report row. The trip and date, the dives with site, depth, time and visibility, the guide's summary and an Add to my log toggle with aria-pressed. The state is in words (Added to your log, Not in your log) with a mark. Report values are props. */
const DiveReportRow = React.forwardRef<HTMLDivElement, DiveReportRowProps>(({ trip, date, stops, summary, added, defaultAdded = false, onAddedChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(added, defaultAdded, onAddedChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", on ? "border-primary" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{trip}</p><p className="text-xs text-muted-foreground">{date}</p></div>
      <ol className="mt-1 flex flex-col gap-1">{stops.map((s, i) => <li key={s.id} className="text-xs"><span className="font-semibold text-foreground">Dive {i + 1}, {s.site}</span><span className="text-muted-foreground">, {s.depth} m, {s.minutes} min{s.visibility !== undefined ? `, visibility ${s.visibility} m` : ""}</span></li>)}</ol>
      {summary && <p className="mt-1 break-words text-xs text-foreground">{summary}</p>}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2"><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Added to your log" : "Not in your log"}</p><button type="button" aria-pressed={on} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Remove from log" : "Add to my log"}</button></div>
    </div>
  );
});
DiveReportRow.displayName = "DiveReportRow";

export { DiveReportRow };
