"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface GateWindow { id: string; gate: string; /** Time range text, for example "18:00 - 18:30". */ range: string }
export interface GateWindowStripProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  windows: GateWindow[];
  /** Id of the window assigned to this ticket. */
  assigned?: string;
  /** Id of the window open right now. */
  current?: string;
}

/** Entry gate time windows in a strip. The assigned and current ones are marked in words. */
export const GateWindowStrip = React.forwardRef<HTMLDivElement, GateWindowStripProps>(({ windows, assigned, current, className, label, ...props }, ref) => (
  <div ref={ref} role="list" aria-label={label ?? "Entry windows"} className={cn("box-border grid w-full max-w-md auto-cols-fr grid-flow-col gap-1.5", className)} {...props}>
    {windows.map((w) => {
      const mine = w.id === assigned; const open = w.id === current;
      return <div key={w.id} role="listitem" className={cn("box-border grid min-w-0 gap-0.5 rounded-lg border p-2 text-center", mine ? "border-primary bg-primary/10" : "border-border bg-card")}><span className="text-xs font-bold text-foreground">Gate {w.gate}</span><span className="text-[11px] tabular-nums text-muted-foreground">{w.range}</span><span className={cn("min-h-4 text-[11px] font-semibold", mine ? "text-primary" : open ? "text-success" : "text-transparent")}>{mine ? "Your window" : open ? "Open now" : "-"}</span></div>;
    })}
  </div>
));
GateWindowStrip.displayName = "GateWindowStrip";
