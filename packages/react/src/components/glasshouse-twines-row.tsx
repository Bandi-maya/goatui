"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshouseTwinesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Twine entries, each with its count. */
  twines: GlasshouseTwine[];
}

export interface GlasshouseTwine {
  id: string;
  /** Twine type as written, such as Jute. */
  label: string;
  /** Balls in stock. */
  balls: number;
}

/** A twines row. A ball of twine for each type with its count, the most solid, and a line in words (Twines 2 types, 7 balls, most Jute). Counts are props from the bench, display only, nothing is advised. */
const GlasshouseTwinesRow = React.forwardRef<HTMLDivElement, GlasshouseTwinesRowProps>(({twines, className, ...props }, ref) => {
  const total = twines.reduce((a, x) => a + x.balls, 0);
  const top = Math.max(0, ...twines.map((x) => x.balls));
  const most = twines.find((x) => x.balls === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{twines.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><circle cx="10" cy="10" r="7.5" />{x === most ? null : <path d="M3.5 7 C8 9.5 12 9.5 16.5 7 M3.5 13 C8 10.5 12 10.5 16.5 13" fill="none" />}</svg><span>{x.balls}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{twines.length === 0 || !most || total === 0 ? "Twines none in stock" : `Twines ${twines.length} ${twines.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "ball" : "balls"}, most ${most.label}`}</p>
    </div>
  );
});
GlasshouseTwinesRow.displayName = "GlasshouseTwinesRow";

export { GlasshouseTwinesRow };
