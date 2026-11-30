"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryHidesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Leather finishes with the hides in stock. */
  finishes: SaddleryHide[];
}

export interface SaddleryHide {
  id: string;
  /** Finish as written, such as Havana. */
  label: string;
  /** Hides in stock. */
  hides: number;
}

/** A leather hides row. A tile for each finish with the finish named in words and a stack mark for each hide in stock, and a line in words (Hides 3 finishes, 12 hides, most Havana). Counts are props from the counter, display only, nothing is advised. */
const SaddleryHidesRow = React.forwardRef<HTMLDivElement, SaddleryHidesRowProps>(({ finishes, className, ...props }, ref) => {
  const total = finishes.reduce((a, f) => a + f.hides, 0);
  const top = Math.max(0, ...finishes.map((f) => f.hides));
  const most = finishes.find((f) => f.hides === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-3 gap-2 text-xs font-bold tabular-nums text-foreground">{finishes.map((f) => (<li key={f.id} className="flex flex-col gap-1 rounded-md border-2 border-foreground bg-card p-2"><span>{f.label}</span><span className="flex flex-col gap-0.5">{Array.from({ length: Math.min(f.hides, 6) }, (_, i) => (<span key={i} className="block h-1.5 rounded-sm bg-foreground" />))}</span><span>{f.hides}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{finishes.length === 0 || !most || total === 0 ? "Hides none in stock" : `Hides ${finishes.length} ${finishes.length === 1 ? "finish" : "finishes"}, ${total} ${total === 1 ? "hide" : "hides"}, most ${most.label}`}</p>
    </div>
  );
});
SaddleryHidesRow.displayName = "SaddleryHidesRow";

export { SaddleryHidesRow };
