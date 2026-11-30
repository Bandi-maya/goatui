"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SortKey = "name" | "date" | "size";
export type ViewMode = "list" | "grid";

export interface SortViewBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  sort?: SortKey;
  defaultSort?: SortKey;
  /** True when sorting from low to high. */
  ascending?: boolean;
  defaultAscending?: boolean;
  view?: ViewMode;
  defaultView?: ViewMode;
  onSortChange?: (sort: SortKey, ascending: boolean) => void;
  onViewChange?: (view: ViewMode) => void;
}

const LAB: Record<SortKey, string> = { name: "Name", date: "Date", size: "Size" };
const F = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A bar to sort and view files. Three sort buttons, and choosing the active one again flips the direction, shown by a chevron pointing up or down and the word Ascending or Descending. A two button group switches between List and Grid. */
const SortViewBar = React.forwardRef<HTMLDivElement, SortViewBarProps>(({ sort, defaultSort = "name", ascending, defaultAscending = true, view, defaultView = "list", onSortChange, onViewChange, className, ...props }, ref) => {
  const [s, setS] = React.useState(defaultSort), [asc, setAsc] = React.useState(defaultAscending), [vw, setVw] = React.useState(defaultView);
  const cs = sort ?? s, ca = ascending ?? asc, cv = view ?? vw;
  const pick = (k: SortKey) => { const a = k === cs ? !ca : true; setS(k); setAsc(a); onSortChange?.(k, a); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-card p-2", className)} {...props}>
      <div role="group" aria-label="Sort by" className="flex gap-1">{(Object.keys(LAB) as SortKey[]).map((k) => <button key={k} type="button" aria-pressed={cs === k} onClick={() => pick(k)} className={cn("flex min-h-10 items-center gap-1 rounded-md border-2 border-foreground px-2.5 text-sm font-semibold", cs === k ? "bg-foreground text-background" : "text-foreground", F)}>{LAB[k]}{cs === k && <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={ca ? "M4.5 12.5L10 7l5.5 5.5" : "M4.5 7.5L10 13l5.5-5.5"} /></svg>}</button>)}</div>
      <span className="sr-only" aria-live="polite">Sorted by {LAB[cs]}, {ca ? "ascending" : "descending"}</span>
      <div role="group" aria-label="View" className="flex gap-1">{(["list", "grid"] as ViewMode[]).map((m) => <button key={m} type="button" aria-pressed={cv === m} aria-label={`${m === "list" ? "List" : "Grid"} view`} onClick={() => { setVw(m); onViewChange?.(m); }} className={cn("flex h-10 w-10 items-center justify-center rounded-md border-2 border-foreground", cv === m ? "bg-foreground text-background" : "text-foreground", F)}><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={m === "list" ? "M4 6h12M4 10h12M4 14h12" : "M4 4h5v5H4zM11 4h5v5h-5zM4 11h5v5H4zM11 11h5v5h-5z"} /></svg></button>)}</div>
    </div>
  );
});
SortViewBar.displayName = "SortViewBar";

export { SortViewBar };
