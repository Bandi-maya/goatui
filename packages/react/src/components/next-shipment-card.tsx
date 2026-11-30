"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface NextShipmentItem { id: string; name: string; src?: string }
export interface NextShipmentCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** Date text, for example "Tue, Dec 10". */
  date: string;
  /** Relative text, for example "in 6 days". */
  relative?: string;
  items: NextShipmentItem[];
  /** Status text for pause or skip, for example "Skipped". */
  status?: string;
  onChangeDate?: () => void;
  onEditItems?: () => void;
}

/** Card for the next box or shipment: date, items inside and actions. */
export const NextShipmentCard = React.forwardRef<HTMLDivElement, NextShipmentCardProps>(({ date, relative, items, status, onChangeDate, onEditItems, className, label, ...props }, ref) => (
  <section ref={ref} aria-label={label ?? "Next shipment"} className={cn("box-border grid w-full max-w-sm gap-3 rounded-2xl border border-border bg-card p-4", className)} {...props}>
    <div className="flex items-start justify-between gap-2"><div className="grid"><span className="text-xs text-muted-foreground">Next shipment</span><span className="text-lg font-bold text-foreground">{date}</span>{relative && <span className="text-xs text-muted-foreground">{relative}</span>}</div>{status && <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">{status}</span>}</div>
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{items.map((i) => <li key={i.id} className="flex items-center gap-1.5 rounded-lg bg-muted py-1 pl-1 pr-2 text-xs text-foreground">{i.src ? <img src={i.src} alt="" className="block h-6 w-6 rounded object-cover" /> : <span aria-hidden className="h-6 w-6 rounded bg-border" />}{i.name}</li>)}</ul>
    {(onChangeDate || onEditItems) && <div className="flex gap-2">{onChangeDate && <button type="button" onClick={onChangeDate} className="h-8 appearance-none rounded-md border border-border bg-transparent px-3 text-xs font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Change date</button>}{onEditItems && <button type="button" onClick={onEditItems} className="h-8 appearance-none rounded-md border border-border bg-transparent px-3 text-xs font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit items</button>}</div>}
  </section>
));
NextShipmentCard.displayName = "NextShipmentCard";
