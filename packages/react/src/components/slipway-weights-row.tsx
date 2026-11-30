"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayWeightsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Trailer and boat weight in kilograms. */
  kg: number;
  /** Rated weight in kilograms. */
  ratedKg: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const kgs = (n: number) => `${n.toLocaleString("en-US")} kg`;

/** A trailer weight row. A bar with a heavy mark at the rated weight and the weight filled, and a line in words (Weight 1,350 kg, 150 kg under the 1,500 kg rating, or Weight 1,620 kg, 120 kg over the 1,500 kg rating). The frame turns to the warning token over the rating. Weights are props from the desk, nothing is advised. */
const SlipwayWeightsRow = React.forwardRef<HTMLDivElement, SlipwayWeightsRowProps>(({ kg, ratedKg, className, ...props }, ref) => {
  const over = kg > ratedKg;
  const span = Math.max(kg, ratedKg, 1) * 1.15;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(kg / span) * 100}%` }} /><span className="absolute -inset-y-1 w-1 rounded-md bg-foreground" style={{ left: `calc(${(ratedKg / span) * 100}% - 2px)` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{kg === ratedKg ? `Weight ${kgs(kg)}, on the ${kgs(ratedKg)} rating` : `Weight ${kgs(kg)}, ${kgs(Math.abs(kg - ratedKg))} ${over ? "over" : "under"} the ${kgs(ratedKg)} rating`}</p>
    </div>
  );
});
SlipwayWeightsRow.displayName = "SlipwayWeightsRow";

export { SlipwayWeightsRow };
