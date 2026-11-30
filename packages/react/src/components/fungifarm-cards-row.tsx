"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmCardsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Recipe cards handed out. */
  given: number;
  /** Recipe cards printed. */
  printed: number;
}


/** A recipe cards row. A ticket stub with the cards given as a large number over the printed total, a dashed edge on the stub and a line in words (Cards 40 given, 20 left, or Cards none left). Counts are props from the desk, nothing is advised. */
const FungifarmCardsRow = React.forwardRef<HTMLDivElement, FungifarmCardsRowProps>(({ given, printed, className, ...props }, ref) => {
  const g = Math.min(given, printed);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex items-stretch gap-0 overflow-hidden border-border p-0", className)} {...props}>
      <div aria-hidden className="flex flex-1 flex-col items-center justify-center border-r-2 border-dashed border-border py-2"><span className="text-2xl font-bold tabular-nums text-foreground">{g}</span><span className="text-xs font-semibold text-foreground">given</span></div>
      <div aria-hidden className="flex w-20 flex-col items-center justify-center bg-foreground py-2 text-card"><span className="text-lg font-bold tabular-nums">{printed}</span><span className="text-xs font-semibold">printed</span></div>
      <p role="status" className="sr-only">{g >= printed ? "Cards none left" : `Cards ${g} given, ${printed - g} left`}</p>
    </div>
  );
});
FungifarmCardsRow.displayName = "FungifarmCardsRow";

export { FungifarmCardsRow };
