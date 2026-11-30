"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipWantRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Titles on the wantlist. */
  wants: CrateflipWant[];
}

export interface CrateflipWant {
  id: string;
  /** Title as written. */
  title: string;
  /** Whether a copy is in stock. */
  inStock: boolean;
}

/** A wantlist match row. One line per title with a tick when in stock and a cross when not, and a line in words (2 of 4 wanted titles in stock, or All 2 wanted titles in stock). Stock flags are props from the counter, nothing is reserved. */
const CrateflipWantRow = React.forwardRef<HTMLDivElement, CrateflipWantRowProps>(({ wants, className, ...props }, ref) => {
  const n = wants.filter((w) => w.inStock).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{wants.map((w) => (<li key={w.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", w.inStock ? "border-border" : "border-dashed border-border")}>{w.inStock ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{w.title}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === wants.length ? `All ${wants.length} wanted titles in stock` : `${n} of ${wants.length} wanted titles in stock`}</p>
    </div>
  );
});
CrateflipWantRow.displayName = "CrateflipWantRow";

export { CrateflipWantRow };
