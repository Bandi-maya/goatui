"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserCombsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tools in the set with whether each is cleaned. */
  tools: HairdresserTool[];
}

export interface HairdresserTool {
  id: string;
  /** Tool as written. */
  label: string;
  /** True when the tool is cleaned. */
  cleaned: boolean;
}

/** A tool set cleaning row. A tile for each tool, solid with a tick when cleaned and an outline with the word to do when not, and a line in words (Combs 7 of 9 cleaned). States are props from the desk, nothing is advised. */
const HairdresserCombsRow = React.forwardRef<HTMLDivElement, HairdresserCombsRowProps>(({ tools, className, ...props }, ref) => {
  const n = tools.filter((t) => t.cleaned).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-3 gap-1.5">{tools.map((t) => (<li key={t.id} className={cn("flex flex-col items-center rounded-md border-2 border-foreground px-1 py-1 text-xs font-bold", t.cleaned ? "bg-foreground text-background" : "bg-card text-foreground")}><span className="flex items-center gap-1">{t.cleaned ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{t.label}</span><span className="font-semibold">{t.cleaned ? "cleaned" : "to do"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{tools.length === 0 ? "Combs none listed" : `Combs ${n} of ${tools.length} cleaned`}</p>
    </div>
  );
});
HairdresserCombsRow.displayName = "HairdresserCombsRow";

export { HairdresserCombsRow };
