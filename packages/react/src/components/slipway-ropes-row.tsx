"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayRopesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rope lines and their length. */
  ropes: SlipwayRope[];
}

export interface SlipwayRope {
  id: string;
  /** Line as written. */
  label: string;
  /** Length in metres. */
  metres: number;
}

/** A rope lengths row. One line for each rope with a bar sized by its length and the metres at the right, and a line in words (Ropes Bow 6 m, Stern 4 m, longest Bow). Lengths are props from the desk, nothing is advised. */
const SlipwayRopesRow = React.forwardRef<HTMLDivElement, SlipwayRopesRowProps>(({ ropes, className, ...props }, ref) => {
  const max = Math.max(1, ...ropes.map((r) => r.metres));
  const top = ropes.reduce((a, r) => (r.metres > a.metres ? r : a), ropes[0]);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{ropes.map((r) => (<li key={r.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-14 shrink-0">{r.label}</span><span className="relative h-3 flex-1 rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(r.metres / max) * 100}%` }} /></span><span className="w-10 text-right tabular-nums">{`${r.metres} m`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!top ? "Ropes none" : `Ropes ${ropes.map((r) => `${r.label} ${r.metres} m`).join(", ")}, longest ${top.label}`}</p>
    </div>
  );
});
SlipwayRopesRow.displayName = "SlipwayRopesRow";

export { SlipwayRopesRow };
