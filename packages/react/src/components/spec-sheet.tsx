"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpecGroup { id: string; title: string; rows: readonly { label: string; value: string }[] }
export interface SpecSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  groups: readonly SpecGroup[];
  openIds?: readonly string[];
  defaultOpenIds?: readonly string[];
  onOpenIdsChange?: (ids: readonly string[]) => void;
}

/** Product specifications in folding groups. Several groups can be open at once, each header says how many rows it holds, and rows are a term and value list. */
const SpecSheet = React.forwardRef<HTMLDivElement, SpecSheetProps>(({ groups, openIds, defaultOpenIds, onOpenIdsChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<readonly string[]>(defaultOpenIds ?? groups.slice(0, 1).map((g) => g.id)), open = openIds ?? inner;
  const toggle = (id: string) => { const n = open.includes(id) ? open.filter((x) => x !== id) : [...open, id]; setInner(n); onOpenIdsChange?.(n); };
  const uid = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-lg divide-y divide-border rounded-md border border-border bg-card", className)} {...props}>
      {groups.map((g) => {
        const on = open.includes(g.id);
        return (
          <div key={g.id}>
            <h3><button type="button" id={`${uid}-${g.id}-b`} aria-expanded={on} aria-controls={`${uid}-${g.id}`} onClick={() => toggle(g.id)} className={cn("flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left text-sm font-semibold text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
              <span>{g.title} <span className="font-normal text-muted-foreground">({g.rows.length})</span></span>
              <svg viewBox="0 0 20 20" aria-hidden className={cn("h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none", on && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 8l5 5 5-5" /></svg>
            </button></h3>
            <dl id={`${uid}-${g.id}`} role="region" aria-labelledby={`${uid}-${g.id}-b`} hidden={!on} className="px-4 pb-3 text-sm">
              {g.rows.map((r) => <div key={r.label} className="flex justify-between gap-4 border-t border-border py-2 first:border-t-0"><dt className="text-muted-foreground">{r.label}</dt><dd className="text-right text-foreground">{r.value}</dd></div>)}
            </dl>
          </div>
        );
      })}
    </div>
  );
});
SpecSheet.displayName = "SpecSheet";

export { SpecSheet };
