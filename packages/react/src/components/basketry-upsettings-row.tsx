"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketryUpsettingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stakes upset. */
  upset: number;
  /** Stakes to upset. */
  stakes: number;
}


/** An upsettings row. An upright stake with its first weave for each stake to upset, solid with a tick for one upset and an outline stake for one waiting, and a line in words (Upsettings 4 of 10 stakes upset). Counts are props from the bench, display only, nothing is advised. */
const BasketryUpsettingsRow = React.forwardRef<HTMLDivElement, BasketryUpsettingsRowProps>(({upset, stakes, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(stakes, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < upset ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < upset ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3v14" /><path d="M5 9c3-2 7-2 10 0 M5 13c3-2 7-2 10 0" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Upsettings ${upset} of ${stakes} ${stakes === 1 ? "stake" : "stakes"} upset`}</p>
    </div>
  );
});
BasketryUpsettingsRow.displayName = "BasketryUpsettingsRow";

export { BasketryUpsettingsRow };
