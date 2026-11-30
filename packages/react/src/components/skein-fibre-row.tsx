"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinFibre {
  id: string;
  /** Fibre as written, for example Merino. */
  name: string;
  /** Share of the yarn in percent. */
  percent: number;
}

export interface SkeinFibreRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fibres on the label. */
  fibres: SkeinFibre[];
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A fibre content row. A bar split by share with a divider between fibres, each fibre listed with its percent, and the label in words (Merino 80%, Nylon 20%, or Adds to 90%, not 100%). The frame turns to the warning token when the shares do not add to 100. Shares are props from the label, nothing is advised. */
const SkeinFibreRow = React.forwardRef<HTMLDivElement, SkeinFibreRowProps>(({ fibres, className, ...props }, ref) => {
  const sum = fibres.reduce((a, f) => a + f.percent, 0);
  const ok = sum === 100;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ok ? "plain" : "warning"], className)} {...props}>
      <div aria-hidden className="flex h-4 w-full overflow-hidden rounded-md border-2 border-foreground">{fibres.map((f, i) => <span key={f.id} className={cn("block h-full", i % 2 === 0 ? "bg-foreground" : "bg-card", i > 0 && "border-l-2 border-foreground")} style={{ width: `${sum > 0 ? (f.percent / Math.max(sum, 100)) * 100 : 0}%` }} />)}</div>
      <ul className="mt-2 flex flex-col gap-0.5">{fibres.map((f) => <li key={f.id} className="flex justify-between text-xs text-foreground"><span>{f.name}</span><span className="font-semibold">{f.percent}%</span></li>)}</ul>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{ok ? fibres.map((f) => `${f.name} ${f.percent}%`).join(", ") : `Adds to ${sum}%, not 100%`}</p>
    </div>
  );
});
SkeinFibreRow.displayName = "SkeinFibreRow";

export { SkeinFibreRow };
