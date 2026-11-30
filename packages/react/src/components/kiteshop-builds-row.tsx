"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopBuildsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Kites waiting to be built. */
  waiting: number;
  /** Kites being built. */
  building: number;
  /** Kites built and ready. */
  ready: number;
}


/** A build queue row. Three steps from waiting to building to ready joined by chevrons, each with its count, and a line in words (Builds 4 waiting, 2 building, 5 ready). Counts are props from the bench, display only, nothing is advised. */
const KiteshopBuildsRow = React.forwardRef<HTMLDivElement, KiteshopBuildsRowProps>(({ waiting, building, ready, className, ...props }, ref) => {
  const step = (n: number, word: string, solid: boolean) => (
    <li className={cn("flex flex-1 flex-col items-center rounded-md border-2 border-foreground py-2", solid ? "bg-foreground text-background" : "bg-card text-foreground")}><span className="text-base">{n}</span><span>{word}</span></li>
  );
  const arrow = (<li className="flex items-center text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg></li>);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-stretch gap-1 text-xs font-bold tabular-nums">{step(waiting, "waiting", false)}{arrow}{step(building, "building", false)}{arrow}{step(ready, "ready", true)}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Builds ${waiting} waiting, ${building} building, ${ready} ready`}</p>
    </div>
  );
});
KiteshopBuildsRow.displayName = "KiteshopBuildsRow";

export { KiteshopBuildsRow };
