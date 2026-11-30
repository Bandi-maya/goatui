"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampGearRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items on the owner list. */
  items: string[];
  /** Items counted in the bag. */
  packed: string[];
}


/** A bag check row. One line per listed item with a tick when counted in the bag and a cross when not, and a line in words (3 of 4 items in the bag, missing Leash, or All 4 items in the bag). Lists are props from the desk, nothing is advised. */
const DaycampGearRow = React.forwardRef<HTMLDivElement, DaycampGearRowProps>(({ items, packed, className, ...props }, ref) => {
  const miss = items.filter((i) => !packed.includes(i));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", miss.length ? "border-warning" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{items.map((i) => { const ok = packed.includes(i); return (<li key={i} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", ok ? "border-border" : "border-dashed border-warning")}>{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{i}</li>); })}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{miss.length === 0 ? `All ${items.length} items in the bag` : `${items.length - miss.length} of ${items.length} items in the bag, missing ${miss.join(", ")}`}</p>
    </div>
  );
});
DaycampGearRow.displayName = "DaycampGearRow";

export { DaycampGearRow };
