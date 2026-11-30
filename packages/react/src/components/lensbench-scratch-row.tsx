"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchScratchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Scratch marks counted on the right lens. */
  right: number;
  /** Scratch marks counted on the left lens. */
  left: number;
  /** Most marks drawn as segments. Defaults to 5. */
  max?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A lens scratch row. One line per lens with a segment per mark (solid when counted, outlined when not) and the count in words (None, 1 mark, 3 marks), and a line that reads both (Right lens 2 marks, left lens none). Counts come from the bench check, nothing is advised. */
const LensbenchScratchRow = React.forwardRef<HTMLDivElement, LensbenchScratchRowProps>(({ right, left, max = 5, className, ...props }, ref) => {
  const w = (n: number) => (n === 0 ? "none" : plural(n, "mark"));
  const lens = [["Right lens", right], ["Left lens", left]] as const;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-col gap-2">
        {lens.map(([name, n]) => (
          <div key={name} className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-foreground">{name}</span>
            <span aria-hidden className="flex flex-1 justify-center gap-1">{Array.from({ length: max }, (_, i) => <span key={i} className={cn("h-3 w-3 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />)}</span>
            <span className="min-w-14 text-right text-xs font-semibold text-foreground">{w(n)}</span>
          </div>))}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Right lens ${w(right)}, left lens ${w(left)}`}</p>
    </div>
  );
});
LensbenchScratchRow.displayName = "LensbenchScratchRow";

export { LensbenchScratchRow };
