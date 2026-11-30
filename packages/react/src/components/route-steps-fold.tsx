"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FoldStep { id: string; text: string; distance: string }

export interface RouteStepsFoldProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: readonly FoldStep[];
  /** Summary line, for example 24 min, 12.4 km. */
  summary: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** A route step list that starts as one collapsed row. The row shows the summary, the number of steps and a chevron that turns when open. Open it for a numbered list of instructions with distances. */
const RouteStepsFold = React.forwardRef<HTMLDivElement, RouteStepsFoldProps>(({ steps, summary, open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultOpen), on = open ?? inner, id = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card", className)} {...props}>
      <button type="button" aria-expanded={on} aria-controls={id} onClick={() => { setInner(!on); onOpenChange?.(!on); }} className="flex min-h-12 w-full items-center gap-2 rounded-md px-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-foreground">{summary}</span><span className="block text-xs text-muted-foreground">{steps.length} steps, {on ? "hide" : "show"} directions</span></span>
        <svg aria-hidden viewBox="0 0 20 20" className={cn("h-5 w-5 shrink-0 text-foreground transition-transform duration-200 ease-out motion-reduce:transition-none", on && "rotate-90")} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5" /></svg>
      </button>
      {on && <ol id={id} className="border-t border-border">{steps.map((s, i) => <li key={s.id} className="flex items-baseline gap-2 border-b border-border px-3 py-2 last:border-b-0"><span className="w-5 shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">{i + 1}</span><span className="min-w-0 flex-1 break-words text-sm text-foreground">{s.text}</span><span className="shrink-0 text-xs tabular-nums text-muted-foreground">{s.distance}</span></li>)}</ol>}
    </div>
  );
});
RouteStepsFold.displayName = "RouteStepsFold";

export { RouteStepsFold };
