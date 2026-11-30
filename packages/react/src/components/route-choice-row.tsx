"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RouteChoiceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "title"> {
  /** Duration text, for example 24 min. */
  duration: string;
  /** Distance text, for example 12.4 km. */
  distance: string;
  /** Route name, for example Via Ring Road. */
  via: string;
  /** Tag in words: Fastest, Shortest, Fewer tolls. */
  tag?: string;
  /** Extra line, for example Toll road or 2 min slower. */
  note?: string;
  selected?: boolean;
  onSelect?: () => void;
}

/** One route option in a list. Duration large, distance and via name, an optional tag in words, and a note. The chosen route has a heavy border, a filled radio mark and aria-checked, so it is a radio in a radio group. */
const RouteChoiceRow = React.forwardRef<HTMLDivElement, RouteChoiceRowProps>(({ duration, distance, via, tag, note, selected, onSelect, className, ...props }, ref) => (
  <div ref={ref} role="radio" aria-checked={!!selected} tabIndex={0} onClick={onSelect} onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); onSelect?.(); } }} className={cn("flex w-full max-w-md cursor-pointer items-center gap-3 rounded-md border-2 bg-card p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", selected ? "border-foreground" : "border-border hover:border-foreground", className)} {...props}>
    <span aria-hidden className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground">{selected && <span className="h-2.5 w-2.5 rounded-sm bg-foreground" />}</span>
    <div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold text-foreground">{via}{tag && <span className="ml-2 rounded-md border border-foreground px-1.5 text-xs font-semibold">{tag}</span>}</p>{note && <p className="text-xs text-muted-foreground">{note}</p>}</div>
    <div className="shrink-0 text-right"><p className="text-xl font-semibold tabular-nums leading-tight text-foreground">{duration}</p><p className="text-xs tabular-nums text-muted-foreground">{distance}</p></div>
  </div>
));
RouteChoiceRow.displayName = "RouteChoiceRow";

export { RouteChoiceRow };
