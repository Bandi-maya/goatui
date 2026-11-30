"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NearbyCategory { id: string; label: string; /** Places found nearby. */ count?: number }

export interface NearbyCategoryRailProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  categories: readonly NearbyCategory[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string | null) => void;
}

/** A horizontal rail of nearby categories, such as Fuel or Cafes. Chips scroll sideways, the chosen one is filled with a tick and can be chosen again to clear. Counts are written in the chip. Chevron buttons scroll the rail. */
const NearbyCategoryRail = React.forwardRef<HTMLDivElement, NearbyCategoryRailProps>(({ categories, value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string | null>(defaultValue), cur = value === undefined ? inner : value, rail = React.useRef<HTMLDivElement>(null);
  const scroll = (d: number) => rail.current?.scrollBy({ left: d * 160, behavior: "smooth" });
  const btn = "flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-1.5", className)} {...props}>
      <button type="button" aria-label="Scroll categories left" onClick={() => scroll(-1)} className={btn}><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 4.5L7 10l5.5 5.5" /></svg></button>
      <div ref={rail} role="group" aria-label="Nearby categories" className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto py-1">
        {categories.map((c) => { const on = cur === c.id; return (
          <button key={c.id} type="button" aria-pressed={on} onClick={() => { const n = on ? null : c.id; setInner(n); onValueChange?.(n); }} className={cn("flex min-h-10 shrink-0 items-center gap-1.5 rounded-md border-2 border-foreground px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", on ? "bg-foreground text-background" : "text-foreground")}>
            {on && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{c.label}{c.count !== undefined && <span className="text-xs font-normal tabular-nums">{c.count}</span>}
          </button>); })}
      </div>
      <button type="button" aria-label="Scroll categories right" onClick={() => scroll(1)} className={btn}><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5" /></svg></button>
    </div>
  );
});
NearbyCategoryRail.displayName = "NearbyCategoryRail";

export { NearbyCategoryRail };
