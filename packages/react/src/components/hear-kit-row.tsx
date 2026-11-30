"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HearKitItem {
  id: string;
  /** Item name, for example Cleaning brush. */
  name: string;
  /** Note, for example Replace every 3 months. */
  detail?: string;
}

export interface HearKitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items in a cleaning kit. */
  items: HearKitItem[];
  /** Controlled ids of the items the user has. */
  have?: string[];
  /** Initial ids of the items the user has when uncontrolled. */
  defaultHave?: string[];
  /** Called with the ids of the items the user has when one changes. */
  onHaveChange?: (ids: string[]) => void;
}

/** A cleaning kit row. Each item is a toggle button that reads Have or Missing with a mark (tick or empty box) and a note. A line counts the items in the kit. Controlled or uncontrolled. The kit list is a prop. */
const HearKitRow = React.forwardRef<HTMLDivElement, HearKitRowProps>(({ items, have, defaultHave = [], onHaveChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultHave);
  const cur = have ?? inner;
  const flip = (id: string) => { const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (have === undefined) setInner(next); onHaveChange?.(next); };
  const n = items.filter((i) => cur.includes(i.id)).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {items.map((it) => { const on = cur.includes(it.id); return (
          <li key={it.id}>
            <button type="button" aria-pressed={on} onClick={() => flip(it.id)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
              <span className="min-w-0"><span className="block break-words text-sm font-semibold text-foreground">{it.name}</span>{it.detail && <span className="block text-xs text-muted-foreground">{it.detail}</span>}</span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><span aria-hidden className={cn("flex h-4 w-4 items-center justify-center rounded-sm border-2", on ? "border-primary" : "border-foreground")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>{on ? "Have" : "Missing"}</span>
            </button>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{n} of {items.length} in the kit</p>
    </div>
  );
});
HearKitRow.displayName = "HearKitRow";

export { HearKitRow };
