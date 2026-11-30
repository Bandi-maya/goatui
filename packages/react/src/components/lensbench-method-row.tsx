"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchMethodRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Frame materials with the repair methods the stall lists for each. */
  materials: LensbenchMaterial[];
}

export interface LensbenchMethod {
  id: string;
  /** Method as written, for example Solder. */
  label: string;
  /** Whether the stall does it for this material. */
  ok: boolean;
}

export interface LensbenchMaterial {
  id: string;
  /** Material as written, for example Titanium. */
  name: string;
  methods: LensbenchMethod[];
}

/** A repair methods row. One block per frame material with a chip per method, Yes with a tick when the stall does it and No with a cross and a dashed outline when it does not, and a line that counts them (5 of 8 methods offered). Methods come from the stall list, nothing is recommended. */
const LensbenchMethodRow = React.forwardRef<HTMLDivElement, LensbenchMethodRowProps>(({ materials, className, ...props }, ref) => {
  const all = materials.flatMap((m) => m.methods);
  const yes = all.filter((m) => m.ok).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {materials.map((m) => (
          <li key={m.id} className="rounded-md border-2 border-border bg-card p-3">
            <span className="block text-sm font-semibold text-foreground">{m.name}</span>
            <ul className="mt-2 flex flex-wrap gap-2">
              {m.methods.map((x) => (
                <li key={x.id} className={cn("inline-flex items-center gap-1 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", x.ok ? "border-border" : "border-dashed border-border")}>{x.ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`${x.label}: ${x.ok ? "Yes" : "No"}`}</li>))}
            </ul>
          </li>))}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{`${yes} of ${all.length} methods offered`}</p>
    </div>
  );
});
LensbenchMethodRow.displayName = "LensbenchMethodRow";

export { LensbenchMethodRow };
