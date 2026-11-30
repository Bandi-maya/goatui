"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchBagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items that go back in the bag. */
  items: LensbenchItem[];
  /** Controlled ids of the items in the bag. */
  packed?: string[];
  /** Initial ids in the bag when uncontrolled. */
  defaultPacked?: string[];
  /** Called with the ids in the bag when one changes. */
  onPackedChange?: (ids: string[]) => void;
}

export interface LensbenchItem {
  id: string;
  /** Item as written, for example Case. */
  name: string;
}

/** A bag contents row. Each item is a toggle chip with a tick when it is in the bag, and a line that counts them (2 of 3 in the bag, All 3 in the bag, Nothing in the bag yet). Controlled or uncontrolled. Items are chosen at the bench, nothing is checked against the job. */
const LensbenchBagRow = React.forwardRef<HTMLDivElement, LensbenchBagRowProps>(({ items, packed, defaultPacked, onPackedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultPacked ?? []);
  const cur = packed ?? inner;
  const flip = (id: string) => { const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (packed === undefined) setInner(next); onPackedChange?.(next); };
  const n = items.filter((i) => cur.includes(i.id)).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="group" aria-label="Bag contents" className="flex flex-wrap gap-2">
        {items.map((i) => { const on = cur.includes(i.id); return (
          <button key={i.id} type="button" aria-pressed={on} onClick={() => flip(i.id)} className={cn("inline-flex min-h-10 items-center gap-1 rounded-md border-2 bg-card px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-dashed border-border")}>{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{i.name}</button>); })}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === 0 ? "Nothing in the bag yet" : n === items.length ? `All ${items.length} in the bag` : `${n} of ${items.length} in the bag`}</p>
    </div>
  );
});
LensbenchBagRow.displayName = "LensbenchBagRow";

export { LensbenchBagRow };
