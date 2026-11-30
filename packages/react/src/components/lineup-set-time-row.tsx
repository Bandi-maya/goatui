"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface LineupSetTimeRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  artist: string;
  stage?: string;
  /** Start and end as HH:MM, 24 hour. */
  start: string;
  end: string;
  /** Now as HH:MM. Passed in. Marks the set as live or done. */
  now?: string;
  saved?: boolean;
  onSavedChange?: (saved: boolean) => void;
}

const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

/** Set time row with a live or done note and a save toggle. */
export const LineupSetTimeRow = React.forwardRef<HTMLDivElement, LineupSetTimeRowProps>(({ artist, stage, start, end, now, saved = false, onSavedChange, className, label, ...props }, ref) => {
  const n = now ? mins(now) : undefined;
  const state = n === undefined ? "" : n >= mins(end) ? "Done" : n >= mins(start) ? "Live now" : "";
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card p-3", state === "Done" && "opacity-60", className)} {...props}>
      <div className="w-16 shrink-0 text-sm font-bold tabular-nums text-foreground">{start}<span className="block text-xs font-normal text-muted-foreground">to {end}</span></div>
      <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{artist}</p>{(stage || state) && <p className="m-0 truncate text-xs text-muted-foreground">{stage}{stage && state && " \u00b7 "}{state && <span className={cn("font-semibold", state === "Live now" && "text-success")}>{state}</span>}</p>}</div>
      {onSavedChange && <button type="button" aria-pressed={saved} aria-label={label ?? `Remind me about ${artist}`} onClick={() => onSavedChange(!saved)} className={cn("box-border h-8 shrink-0 appearance-none rounded-lg border px-3 text-xs font-semibold transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", saved ? "border-primary bg-primary/10 text-foreground" : "border-border bg-transparent text-foreground hover:bg-muted")}>{saved ? "\u2713 Saved" : "Save"}</button>}
    </div>
  );
});
LineupSetTimeRow.displayName = "LineupSetTimeRow";
