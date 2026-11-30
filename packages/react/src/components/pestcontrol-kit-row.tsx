"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolKitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Protective kit items with whether each is worn. */
  items: PestcontrolKit[];
}

export interface PestcontrolKit {
  id: string;
  /** Item as written. */
  label: string;
  /** True when the item is worn. */
  worn: boolean;
}

/** A protective kit row. A box for each item, ticked and solid when worn and empty with the word off when not, and a line in words (Kit 4 of 5 worn). States are props from the desk, display only, nothing is advised. */
const PestcontrolKitRow = React.forwardRef<HTMLDivElement, PestcontrolKitRowProps>(({ items, className, ...props }, ref) => {
  const n = items.filter((i) => i.worn).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-2 gap-x-3 gap-y-1.5">{items.map((i) => (<li key={i.id} className="flex items-center gap-2 text-xs font-bold text-foreground"><span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground", i.worn ? "bg-foreground text-background" : "bg-card")}>{i.worn ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span><span>{i.label}</span><span className="ml-auto font-semibold">{i.worn ? "worn" : "off"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{items.length === 0 ? "Kit none listed" : `Kit ${n} of ${items.length} worn`}</p>
    </div>
  );
});
PestcontrolKitRow.displayName = "PestcontrolKitRow";

export { PestcontrolKitRow };
