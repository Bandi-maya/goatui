"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymResetsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wall sections with whether each is reset. */
  sections: BouldergymSection[];
}

export interface BouldergymSection {
  id: string;
  /** Section as written. */
  label: string;
  /** True when the section is reset. */
  done: boolean;
}

/** A wall resets row. A block for each section, solid with a tick and the word reset when done and an outline with the word waiting when not, and a line in words (Resets 2 of 4 sections done). States are props from the desk, nothing is advised. */
const BouldergymResetsRow = React.forwardRef<HTMLDivElement, BouldergymResetsRowProps>(({ sections, className, ...props }, ref) => {
  const n = sections.filter((s) => s.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-2 gap-1.5">{sections.map((s) => (<li key={s.id} className={cn("flex items-center gap-1.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", s.done ? "bg-foreground text-background" : "bg-card text-foreground")}>{s.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}<span>{s.label}</span><span className="ml-auto font-semibold">{s.done ? "reset" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sections.length === 0 ? "Resets none planned" : `Resets ${n} of ${sections.length} sections done`}</p>
    </div>
  );
});
BouldergymResetsRow.displayName = "BouldergymResetsRow";

export { BouldergymResetsRow };
