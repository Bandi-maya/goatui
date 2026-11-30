"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell, focusRing, useControllable } from "../lib/health-utils";

export interface PackingItemWorker {
  id: string;
  label: string;
}

export interface PackingGroupWorker {
  title: string;
  items: readonly PackingItemWorker[];
}

export interface PackingChecklistPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  title?: string;
  groups: readonly PackingGroupWorker[];
  /** Ids of packed items. */
  packed?: readonly string[];
  defaultPacked?: readonly string[];
  onPackedChange?: (ids: string[]) => void;
}

/** A packing list by group with an overall progress bar. */
const PackingChecklistWorker = React.forwardRef<HTMLDivElement, PackingChecklistPropsWorker>(({ title = "Packing list", groups, packed, defaultPacked = [], onPackedChange, className, ...props }, ref) => {
  const [ids, setIds] = useControllable<readonly string[]>(packed, defaultPacked, onPackedChange as ((v: readonly string[]) => void) | undefined);
  const total = groups.reduce((a, g) => a + g.items.length, 0);
  const have = groups.reduce((a, g) => a + g.items.filter((i) => ids.includes(i.id)).length, 0);
  const toggle = (id: string) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <strong className="text-sm">{title}</strong>
        <span role="status" className="text-xs tabular-nums text-muted-foreground">{have} of {total} packed</span>
      </div>
      <Meter label="Packed" value={have} max={total} className="mt-2" />
      {groups.map((g) => (
        <fieldset key={g.title} className="mt-3">
          <legend className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{g.title}</legend>
          {g.items.map((it) => (
            <label key={it.id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
              <input type="checkbox" checked={ids.includes(it.id)} onChange={() => toggle(it.id)} className={cn("size-5 accent-primary", focusRing)} />
              <span className={cn(ids.includes(it.id) && "text-muted-foreground line-through")}>{it.label}</span>
            </label>
          ))}
        </fieldset>
      ))}
    </div>
  );
});
PackingChecklistWorker.displayName = "PackingChecklistWorker";

export { PackingChecklistWorker };
