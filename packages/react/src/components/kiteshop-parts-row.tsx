"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopPartsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Parts in the kit. */
  total: number;
  /** Names of the parts not in the kit. */
  missing: string[];
}


/** A kit parts row. A tick or cross chip for each part with the missing parts named, and a line in words (Parts 9 of 11 present, missing bridle ring and line). Names are props from the bench, display only, nothing is advised. */
const KiteshopPartsRow = React.forwardRef<HTMLDivElement, KiteshopPartsRowProps>(({ total, missing, className, ...props }, ref) => {
  const present = Math.max(0, total - missing.length);
  const list = missing.length <= 1 ? missing.join("") : `${missing.slice(0, -1).join(", ")} and ${missing[missing.length - 1]}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1 text-xs font-bold text-foreground">{Array.from({ length: Math.min(total, 30) }, (_, i) => (<li key={i} className={cn("flex h-6 w-6 items-center justify-center rounded-md border-2 border-foreground", i < present ? "bg-foreground text-background" : "bg-card")}>{i < present ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Parts ${present} of ${total} present${missing.length ? `, missing ${list}` : ""}`}</p>
    </div>
  );
});
KiteshopPartsRow.displayName = "KiteshopPartsRow";

export { KiteshopPartsRow };
