"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface Store { id: string; name: string; address: string; km: number; open: boolean }

export interface StoreLocatorListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  stores: Store[];
  /** Controlled selected store id. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string) => void;
}

/** A searchable store list sorted by distance, with an "Open now" filter. Selecting a row fills it and returns its id. */
const StoreLocatorList = React.forwardRef<HTMLDivElement, StoreLocatorListProps>(({ stores, value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string | null>(value, defaultValue, (v) => v && onValueChange?.(v));
  const [q, setQ] = React.useState("");
  const [openOnly, setOpenOnly] = React.useState(false);
  const list = stores.filter((s) => (!openOnly || s.open) && (s.name + " " + s.address).toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.km - b.km);
  return (
    <div ref={ref} className={cn("w-96 max-w-full rounded-2xl border border-border bg-card p-3", className)} {...props}>
      <div className="mb-2 flex gap-2">
        <input type="search" aria-label="Search stores" placeholder="Search stores" value={q} onChange={(e) => setQ(e.target.value)} className="h-11 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <button type="button" aria-pressed={openOnly} onClick={() => setOpenOnly(!openOnly)} className={cn("inline-flex h-11 shrink-0 items-center rounded-full border px-4 text-sm font-medium active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", openOnly ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground [@media(hover:hover)]:hover:bg-muted")}>Open now</button>
      </div>
      <ul role="listbox" aria-label="Stores" className="m-0 flex max-h-72 list-none flex-col gap-1 overflow-y-auto p-0">
        {list.length === 0 && <li className="p-6 text-center text-sm text-muted-foreground">No stores found.</li>}
        {list.map((s) => (
          <li key={s.id} role="option" aria-selected={sel === s.id}>
            <button type="button" onClick={() => setSel(s.id)} className={cn("flex min-h-11 w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition-[color,background-color,transform] duration-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", sel === s.id ? "bg-primary text-primary-foreground" : "[@media(hover:hover)]:hover:bg-muted")}>
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{s.name}</span><span className={cn("block truncate text-xs", sel === s.id ? "opacity-80" : "text-muted-foreground")}>{s.address}</span></span>
              <span className="flex shrink-0 flex-col items-end gap-0.5"><span className="text-xs tabular-nums">{s.km < 1 ? Math.round(s.km * 1000) + " m" : s.km.toFixed(1) + " km"}</span><span className={cn("text-[11px] font-medium", s.open ? (sel === s.id ? "" : "text-emerald-500") : sel === s.id ? "opacity-70" : "text-muted-foreground")}>{s.open ? "Open" : "Closed"}</span></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
});
StoreLocatorList.displayName = "StoreLocatorList";

export { StoreLocatorList };
