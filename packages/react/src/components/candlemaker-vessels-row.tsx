"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerVesselsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Jars filled with wax. */
  filled: number;
  /** Jars still empty. */
  empty: number;
  /** Jars cracked. */
  cracked: number;
}


/** A jar vessels row. Three cells for filled, empty and cracked, solid, dashed and crossed, each with its count, and a line in words (Vessels 20, 12 filled, 6 empty, 2 cracked). Counts are props from the desk, nothing is advised. */
const CandlemakerVesselsRow = React.forwardRef<HTMLDivElement, CandlemakerVesselsRowProps>(({ filled, empty, cracked, className, ...props }, ref) => {
  const cells = [
    { k: "filled", n: filled, cls: "border-foreground bg-foreground text-background", mark: <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> },
    { k: "empty", n: empty, cls: "border-dashed border-foreground text-foreground", mark: <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg> },
    { k: "cracked", n: cracked, cls: "border-foreground text-foreground", mark: <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> },
  ];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="grid grid-cols-3 gap-2">{cells.map((c) => (<div key={c.k} className={cn("flex flex-col items-center gap-0.5 rounded-md border-2 py-2 text-xs font-bold", c.cls)}><span className="flex items-center gap-1 text-base tabular-nums">{c.mark}{c.n}</span><span>{c.k}</span></div>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Vessels ${filled + empty + cracked}, ${filled} filled, ${empty} empty, ${cracked} cracked`}</p>
    </div>
  );
});
CandlemakerVesselsRow.displayName = "CandlemakerVesselsRow";

export { CandlemakerVesselsRow };
