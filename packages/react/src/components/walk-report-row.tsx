"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WalkReportStat {
  label: string;
  value: string;
}

export interface WalkReportRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Walk title. */
  walk: string;
  /** Date text. */
  date: string;
  /** Short report text from the guide. */
  summary: string;
  /** Figures for the day, for example Distance walked, 17.4 km. */
  stats?: WalkReportStat[];
  /** Controlled rating from 1 to 5, or 0 for none. */
  rating?: number;
  /** Initial rating when uncontrolled. Defaults to 0. */
  defaultRating?: number;
  /** Called with the rating. */
  onRatingChange?: (rating: number) => void;
}

const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};

/** A trip report row. The walk and date, the guide's summary, figures for the day, and a 1 to 5 rating as a row of numbered radio cells. The rating is written out (Rated 4 of 5, Not rated yet). Controlled or uncontrolled, the report is a prop. */
const WalkReportRow = React.forwardRef<HTMLDivElement, WalkReportRowProps>(({ walk, date, summary, stats, rating, defaultRating = 0, onRatingChange, className, ...props }, ref) => {
  const [r, set] = useCount(rating, defaultRating, 0, 5, onRatingChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{walk}</p><p className="text-xs text-muted-foreground">{date}</p></div>
      <p className="mt-1 break-words text-xs text-foreground">{summary}</p>
      {stats && stats.length > 0 && <dl className="mt-1 grid grid-cols-2 gap-x-3 text-xs">{stats.map((s) => <React.Fragment key={s.label}><dt className="text-muted-foreground">{s.label}</dt><dd className="font-semibold text-foreground">{s.value}</dd></React.Fragment>)}</dl>}
      <div role="radiogroup" aria-label="Rate the walk" className="mt-2 flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" role="radio" aria-checked={r === n} tabIndex={r === n || (r === 0 && n === 1) ? 0 : -1} onClick={() => set(n)} onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); set(Math.min(5, (r || 0) + 1)); } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); set(Math.max(1, (r || 2) - 1)); } }} className={cn("flex min-h-10 flex-1 items-center justify-center rounded-md border-2 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", r === n ? "border-primary" : "border-border")}>{n}</button>)}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{r === 0 ? "Not rated yet" : `Rated ${r} of 5`}</p>
    </div>
  );
});
WalkReportRow.displayName = "WalkReportRow";

export { WalkReportRow };
