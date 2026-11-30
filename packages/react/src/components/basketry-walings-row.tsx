"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketryWalingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wales worked. */
  worked: number;
  /** Wales to work. */
  wales: number;
}


/** A walings row. A three-rod wale for each wale to work, solid with a tick for one worked and an outline wale for one waiting, and a line in words (Walings 2 of 6 wales worked). Counts are props from the bench, display only, nothing is advised. */
const BasketryWalingsRow = React.forwardRef<HTMLDivElement, BasketryWalingsRowProps>(({worked, wales, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(wales, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < worked ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < worked ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6.5h14 M3 10h14 M3 13.5h14" /><path d="M7 4v12 M13 4v12" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Walings ${worked} of ${wales} ${wales === 1 ? "wale" : "wales"} worked`}</p>
    </div>
  );
});
BasketryWalingsRow.displayName = "BasketryWalingsRow";

export { BasketryWalingsRow };
