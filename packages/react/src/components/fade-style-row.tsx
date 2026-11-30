"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeStyleNote {
  id: string;
  /** Part of the cut as written, for example Sides. */
  part: string;
  /** Setting as written, for example Grade 2 blended up. */
  setting: string;
}

export interface FadeStyleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Saved notes for the client. */
  notes: FadeStyleNote[];
  /** Date of the last cut as written. */
  lastCut?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A saved style row. The notes the barber saved for a client as part and setting pairs (Sides, Grade 2 blended up), the date of the last cut, and a line counting the notes (3 style notes saved). Notes are props from the shop's records, nothing is suggested. */
const FadeStyleRow = React.forwardRef<HTMLDivElement, FadeStyleRowProps>(({ notes, lastCut, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <dl className="flex flex-col gap-1 text-xs">{notes.map((n) => <div key={n.id} className="flex items-baseline justify-between gap-2 border-b-2 border-dashed border-border pb-1"><dt className="font-semibold text-foreground">{n.part}</dt><dd className="text-right text-foreground">{n.setting}</dd></div>)}</dl>
    {lastCut && <p className="mt-1 text-xs text-muted-foreground">Last cut {lastCut}</p>}
    <p role="status" className="mt-1 text-xs font-semibold text-foreground">{plural(notes.length, "style note")} saved</p>
  </div>
));
FadeStyleRow.displayName = "FadeStyleRow";

export { FadeStyleRow };
