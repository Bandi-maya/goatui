"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopMeadRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Mead bottles that are young. */
  young: number;
  /** Mead bottles that are ageing. */
  ageing: number;
  /** Mead bottles that are ready. */
  ready: number;
}


/** A mead stages row. A column of bottle marks for each stage, young as an outline, ageing with a heavy outline and ready solid, with the word under it, and a line in words (Mead 6 young, 9 ageing, 4 ready). Counts are props from the counter, display only, nothing is advised. */
const HoneyshopMeadRow = React.forwardRef<HTMLDivElement, HoneyshopMeadRowProps>(({ young, ageing, ready, className, ...props }, ref) => {
  const col = (n: number, word: string, cls: string) => (
    <li className="flex flex-1 flex-col items-center gap-1"><span>{n}</span><span className="flex min-h-6 flex-col-reverse gap-0.5">{Array.from({ length: Math.min(n, 8) }, (_, i) => (<span key={i} className={cn("block h-2 w-6 rounded-sm border-2 border-foreground", cls)} />))}</span><span className="font-semibold">{word}</span></li>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-2 text-xs font-bold tabular-nums text-foreground">{col(young, "young", "bg-card")}{col(ageing, "ageing", "border-4 bg-card")}{col(ready, "ready", "bg-foreground")}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Mead ${young} young, ${ageing} ageing, ${ready} ready`}</p>
    </div>
  );
});
HoneyshopMeadRow.displayName = "HoneyshopMeadRow";

export { HoneyshopMeadRow };
