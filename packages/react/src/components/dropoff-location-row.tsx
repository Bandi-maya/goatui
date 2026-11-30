"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface DropoffHours { day: string; hours: string }

export interface DropoffLocationRowProps extends Omit<LoaderBaseProps, "children" | "title" | "onSelect"> {
  name: string;
  address: string;
  /** Distance text such as "0.8 mi". */
  distance?: string;
  /** Today's hours text, for example "Open until 8 PM". */
  todayHours: string;
  open?: boolean;
  /** Full weekly hours, shown when expanded. */
  hours?: DropoffHours[];
  selected?: boolean;
  onSelectLocation?: () => void;
}

/** Drop-off point with today's hours, an expandable weekly list and a Select button. */
export const DropoffLocationRow = React.forwardRef<HTMLDivElement, DropoffLocationRowProps>(({ name, address, distance, todayHours, open = true, hours = [], selected, onSelectLocation, className, label, ...props }, ref) => {
  const [show, setShow] = React.useState(false);
  const id = React.useId();
  return (
    <div ref={ref} role="listitem" aria-label={label ?? name} className={cn("box-border grid w-full max-w-md gap-2 rounded-xl border bg-card p-3", selected ? "border-primary" : "border-border", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="grid min-w-0 gap-0.5"><span className="truncate text-sm font-semibold text-foreground">{name}</span><span className="truncate text-xs text-muted-foreground">{address}</span></div>
        {distance && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{distance}</span>}
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className={cn("text-xs font-medium", open ? "text-success" : "text-destructive")}>{todayHours}</span>
        <div className="flex gap-2">
          {hours.length > 0 && <button type="button" aria-expanded={show} aria-controls={id} onClick={() => setShow((s) => !s)} className="appearance-none rounded-md border-0 bg-transparent p-0 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{show ? "Hide hours" : "All hours"}</button>}
          {onSelectLocation && <button type="button" aria-pressed={!!selected} onClick={onSelectLocation} className="h-8 appearance-none rounded-md border border-border bg-transparent px-3 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring h-7">{selected ? "Selected" : "Select"}</button>}
        </div>
      </div>
      {show && <dl id={id} className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-xs">{hours.map((h) => <React.Fragment key={h.day}><dt className="text-muted-foreground">{h.day}</dt><dd className="m-0 tabular-nums text-foreground">{h.hours}</dd></React.Fragment>)}</dl>}
    </div>
  );
});
DropoffLocationRow.displayName = "DropoffLocationRow";
