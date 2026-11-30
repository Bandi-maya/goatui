"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ArrowFlagLevel = 0 | 1 | 2 | 3;

export interface ArrowFlag {
  id: string;
  /** Where the flag stands, as written, for example 18 m line. */
  label: string;
  /** How the flag hangs: 0 limp, 1 light, 2 steady, 3 strong. */
  level: ArrowFlagLevel;
  /** Direction the wind comes from, as written, for example west. */
  from: string;
}

export interface ArrowFlagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Flags on the range. */
  flags: ArrowFlag[];
  /** Reading time as written. */
  readAt?: string;
}

const LEVEL = ["Limp", "Light", "Steady", "Strong"] as const;

/** A wind flag row. Each flag on the range as a pole with a pennant whose length grows with the level (Limp, Light, Steady, Strong), the level and the direction it comes from in words, and a line with the reading time and the strongest level. Flags are props, nothing is read from a sensor and nothing is advised. */
const ArrowFlagRow = React.forwardRef<HTMLDivElement, ArrowFlagRowProps>(({ flags, readAt, className, ...props }, ref) => {
  const top = flags.reduce((a, f) => Math.max(a, f.level), 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {flags.map((f) => (
          <li key={f.id} className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-3"><svg aria-hidden viewBox="0 0 40 24" className="h-6 w-10 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 2v21" strokeWidth="2.4" strokeLinecap="round" /><path d={f.level === 0 ? "M4 3L8 14L5.5 15" : `M4 3H${10 + f.level * 8}L${8 + f.level * 8} 8L${10 + f.level * 8} 13H4`} fill="currentColor" /></svg><span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{f.label}</span><span className="block text-xs text-muted-foreground">from the {f.from}</span></span></span>
            <span className="shrink-0 text-xs font-semibold text-foreground">{LEVEL[f.level]}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{flags.length === 0 ? "No flags" : `${readAt ? `Read ${readAt}, ` : ""}strongest ${LEVEL[top].toLowerCase()}`}</p>
    </div>
  );
});
ArrowFlagRow.displayName = "ArrowFlagRow";

export { ArrowFlagRow };
