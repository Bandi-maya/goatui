"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkLayingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Batches spun. */
  spun: number;
  /** Batches laid. */
  laid: number;
  /** Batches closed. */
  closed: number;
}


/** A laying stages row. Three round nodes on one line, spun as an outline, laid with a heavy outline and closed solid, each with its count and word under it, and a line in words (Laying 7 spun, 4 laid, 2 closed). Counts are props from the yard, display only, nothing is advised. */
const RopewalkLayingRow = React.forwardRef<HTMLDivElement, RopewalkLayingRowProps>(({ spun, laid, closed, className, ...props }, ref) => {
  const node = (n: number, word: string, cls: string) => (
    <li className="flex flex-col items-center gap-1"><span className={cn("flex h-10 w-10 items-center justify-center rounded-full border-foreground text-sm", cls)}>{n}</span><span className="font-semibold">{word}</span></li>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative text-xs font-bold tabular-nums text-foreground">
        <span className="absolute inset-x-8 top-5 block h-0.5 bg-foreground" />
        <ul className="relative flex justify-between px-1">{node(spun, "spun", "border-2 bg-card")}{node(laid, "laid", "border-4 bg-card")}{node(closed, "closed", "border-2 bg-foreground text-background")}</ul>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Laying ${spun} spun, ${laid} laid, ${closed} closed`}</p>
    </div>
  );
});
RopewalkLayingRow.displayName = "RopewalkLayingRow";

export { RopewalkLayingRow };
