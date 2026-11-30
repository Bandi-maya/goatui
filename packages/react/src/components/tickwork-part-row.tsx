"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TickworkPartState = "needed" | "ordered" | "fitted";

export interface TickworkPart {
  id: string;
  /** Part as written, for example Mainspring. */
  name: string;
  /** Where the part is: needed, ordered or fitted. */
  state: TickworkPartState;
}

export interface TickworkPartRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Parts for one repair. */
  parts: TickworkPart[];
}

const LINE = { needed: "border-dashed border-border text-muted-foreground", ordered: "border-border", fitted: "border-foreground" } as const;
const WORD = { needed: "Needed", ordered: "Ordered", fitted: "Fitted" } as const;

/** A repair parts row. Each part with its state in words (Needed, Ordered, Fitted), a dashed outline when needed and a tick when fitted, and a line counting them (1 needed, 1 ordered, 2 fitted). Parts are props from the bench, nothing is ordered. */
const TickworkPartRow = React.forwardRef<HTMLDivElement, TickworkPartRowProps>(({ parts, className, ...props }, ref) => {
  const n = (s: TickworkPartState) => parts.filter((p) => p.state === s).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {parts.map((p) => <li key={p.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", LINE[p.state])}><span className="text-sm font-semibold">{p.name}</span><span className="inline-flex items-center gap-1 font-semibold">{p.state === "fitted" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{WORD[p.state]}</span></li>)}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n("needed")} needed, {n("ordered")} ordered, {n("fitted")} fitted</p>
    </div>
  );
});
TickworkPartRow.displayName = "TickworkPartRow";

export { TickworkPartRow };
