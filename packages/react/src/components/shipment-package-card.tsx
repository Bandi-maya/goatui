"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ShipmentItem { id: string; name: string; quantity: number }
export interface ShipmentPackageCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** For example "Package 1 of 2". */
  heading: string;
  carrier: string;
  trackingNumber: string;
  status: string;
  items: ShipmentItem[];
  /** Tracking page URL. Renders the track link when set. */
  trackUrl?: string;
  onCopyTracking?: (trackingNumber: string) => void;
}

/** One package of an order: carrier, tracking number, status and the items inside. */
export const ShipmentPackageCard = React.forwardRef<HTMLDivElement, ShipmentPackageCardProps>(({ heading, carrier, trackingNumber, status, items, trackUrl, onCopyTracking, className, label, ...props }, ref) => (
  <article ref={ref} aria-label={label ?? heading} className={cn("box-border grid w-full max-w-md gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="flex items-baseline justify-between gap-2"><h3 className="m-0 text-sm font-semibold text-foreground">{heading}</h3><span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground">{status}</span></div>
    <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground"><span>{carrier}</span><span className="font-mono">{trackingNumber}</span>{onCopyTracking && <button type="button" onClick={() => onCopyTracking(trackingNumber)} aria-label="Copy tracking number" className="appearance-none rounded border-0 bg-transparent p-0.5 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Copy</button>}</div>
    <ul className="m-0 grid list-none gap-0.5 p-0 text-xs text-foreground">{items.map((i) => <li key={i.id} className="flex justify-between gap-2"><span className="truncate">{i.name}</span><span className="shrink-0 tabular-nums text-muted-foreground">x{i.quantity}</span></li>)}</ul>
    {trackUrl && <a href={trackUrl} className="inline-flex h-8 w-fit items-center rounded-md border border-border px-3 text-xs font-semibold text-foreground no-underline hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Track package</a>}
  </article>
));
ShipmentPackageCard.displayName = "ShipmentPackageCard";
