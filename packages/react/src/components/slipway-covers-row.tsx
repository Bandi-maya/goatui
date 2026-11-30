"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipwayCoversRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Boats and their cover state. */
  covers: SlipwayCover[];
}

export interface SlipwayCover {
  id: string;
  /** Boat as written. */
  label: string;
  /** Whether the cover is on. */
  on: boolean;
}

/** A boat covers row. A chip for each boat, solid with a tick when the cover is on and dashed with the word off when not, and a line in words (Covers 2 of 4 on, 2 off). States are props from the desk, nothing is advised. */
const SlipwayCoversRow = React.forwardRef<HTMLDivElement, SlipwayCoversRowProps>(({ covers, className, ...props }, ref) => {
  const n = covers.filter((c) => c.on).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{covers.map((c) => (<li key={c.id} className={cn("inline-flex items-center gap-1 rounded-md border-2 border-foreground px-2 py-0.5 text-xs font-bold", c.on ? "bg-foreground text-card" : "border-dashed text-foreground")}>{c.on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{c.label}{c.on ? "" : " off"}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Covers ${n} of ${covers.length} on, ${covers.length - n} off`}</p>
    </div>
  );
});
SlipwayCoversRow.displayName = "SlipwayCoversRow";

export { SlipwayCoversRow };
