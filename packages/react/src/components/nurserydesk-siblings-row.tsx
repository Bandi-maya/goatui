"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskSiblingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Siblings in the family. */
  siblings: NurserydeskSibling[];
}

export interface NurserydeskSibling {
  id: string;
  /** Sibling as written. */
  label: string;
  /** Whether the sibling is collected. */
  collected: boolean;
}

/** A siblings row. Round chips joined by a line, one for each sibling with the name under it, filled when collected and dashed when still in, and a line in words (Siblings 2 of 3 collected, 1 still in, or All 3 siblings collected). States are props from the desk, nothing is advised. */
const NurserydeskSiblingsRow = React.forwardRef<HTMLDivElement, NurserydeskSiblingsRowProps>(({ siblings, className, ...props }, ref) => {
  const n = siblings.filter((c) => c.collected).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-start">{siblings.map((c, i) => (<li key={c.id} className="flex flex-1 flex-col items-center gap-1 text-center text-xs font-semibold text-foreground"><span className="flex w-full items-center">{i > 0 ? <span className="h-0.5 flex-1 bg-foreground" /> : <span className="flex-1" />}<span className={cn("inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-foreground", c.collected ? "bg-foreground text-card" : "border-dashed")}>{c.collected ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>{i < siblings.length - 1 ? <span className="h-0.5 flex-1 bg-foreground" /> : <span className="flex-1" />}</span><span>{c.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === siblings.length ? `All ${siblings.length} ${siblings.length === 1 ? "sibling" : "siblings"} collected` : `Siblings ${n} of ${siblings.length} collected, ${siblings.length - n} still in`}</p>
    </div>
  );
});
NurserydeskSiblingsRow.displayName = "NurserydeskSiblingsRow";

export { NurserydeskSiblingsRow };
