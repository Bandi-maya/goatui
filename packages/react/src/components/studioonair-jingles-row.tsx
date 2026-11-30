"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairJinglesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Jingle pads on the desk. */
  pads: StudioonairPad[];
}

export interface StudioonairPad {
  id: string;
  /** Pad name as written. */
  label: string;
  /** Whether the jingle has played. */
  played: boolean;
}

/** A jingle pads row. A grid of numbered pads, solid with a tick when played and dashed when not, and a line in words (Jingles 3 of 8 played, or Jingles all 8 played). States are props from the desk, display only. */
const StudioonairJinglesRow = React.forwardRef<HTMLDivElement, StudioonairJinglesRowProps>(({ pads, className, ...props }, ref) => {
  const n = pads.filter((p) => p.played).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-4 gap-1.5">{pads.map((p) => (<li key={p.id} className={cn("flex h-10 flex-col items-center justify-center rounded-md border-2 border-foreground text-xs font-bold", p.played ? "bg-foreground text-card" : "border-dashed text-foreground")}><span className="inline-flex items-center gap-0.5">{p.played ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span><span>{p.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n >= pads.length && pads.length > 0 ? `Jingles all ${pads.length} played` : `Jingles ${n} of ${pads.length} played`}</p>
    </div>
  );
});
StudioonairJinglesRow.displayName = "StudioonairJinglesRow";

export { StudioonairJinglesRow };
