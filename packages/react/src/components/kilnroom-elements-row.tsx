"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomElementsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Heating elements in the kiln. */
  elements: KilnroomElement[];
}

export interface KilnroomElement {
  id: string;
  /** Element as written. */
  label: string;
  /** Whether the element is worn. */
  worn: boolean;
}

/** A heating elements row. A chip for each element, solid with a tick when sound and dashed with a cross when worn, and a line in words (Elements 4 listed, 3 sound, 1 worn). States are props from the desk, nothing is advised. */
const KilnroomElementsRow = React.forwardRef<HTMLDivElement, KilnroomElementsRowProps>(({ elements, className, ...props }, ref) => {
  const w = elements.filter((e) => e.worn).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-wrap gap-1.5">{elements.map((e) => (<li key={e.id} className={cn("inline-flex items-center gap-1 rounded-md border-2 px-2 py-1 text-xs font-semibold", e.worn ? "border-dashed border-foreground text-foreground" : "border-foreground bg-foreground text-card")}>{e.worn ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{e.label}<span>{e.worn ? "worn" : "sound"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Elements ${elements.length} listed, ${elements.length - w} sound, ${w} worn`}</p>
    </div>
  );
});
KilnroomElementsRow.displayName = "KilnroomElementsRow";

export { KilnroomElementsRow };
