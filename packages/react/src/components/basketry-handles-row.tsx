"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketryHandlesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Handles fitted. */
  fitted: number;
  /** Handles to fit. */
  handles: number;
}


/** A handles row. An arched handle with wraps for each handle to fit, solid with a tick for one fitted and an outline handle for one waiting, and a line in words (Handles 2 of 5 handles fitted). Counts are props from the bench, display only, nothing is advised. */
const BasketryHandlesRow = React.forwardRef<HTMLDivElement, BasketryHandlesRowProps>(({fitted, handles, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(handles, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < fitted ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < fitted ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 15V10a5 5 0 0 1 10 0v5" /><path d="M5 15h10" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Handles ${fitted} of ${handles} ${handles === 1 ? "handle" : "handles"} fitted`}</p>
    </div>
  );
});
BasketryHandlesRow.displayName = "BasketryHandlesRow";

export { BasketryHandlesRow };
