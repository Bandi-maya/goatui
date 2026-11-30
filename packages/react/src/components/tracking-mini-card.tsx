"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface TrackingMiniCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  carrier: string;
  trackingNumber: string;
  /** Latest status text. */
  status: string;
  /** Latest event place and time text. */
  lastEvent?: string;
  /** Progress from 0 to 1. */
  progress: number;
  /** Estimated arrival text. */
  eta?: string;
  onTrack?: () => void;
}

/** Small tracking card with progress, last event and ETA. */
export const TrackingMiniCard = React.forwardRef<HTMLDivElement, TrackingMiniCardProps>(({ carrier, trackingNumber, status, lastEvent, progress, eta, onTrack, className, label, ...props }, ref) => {
  const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);
  return (
    <article ref={ref} aria-label={label ?? `${carrier} ${trackingNumber}`} className={cn("box-border grid w-full max-w-sm gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><span className="text-xs font-medium text-muted-foreground">{carrier}</span><span className="font-mono text-[11px] text-muted-foreground">{trackingNumber}</span></div>
      <div className="text-sm font-semibold text-foreground">{status}</div>
      <div role="progressbar" aria-label="Delivery progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", pct >= 100 ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} /></div>
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground"><span className="truncate">{lastEvent}</span>{eta && <span className="shrink-0 font-medium text-foreground">{eta}</span>}</div>
      {onTrack && <button type="button" onClick={onTrack} className="h-8 appearance-none rounded-md border border-border bg-transparent px-3 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring justify-self-start">Track package</button>}
    </article>
  );
});
TrackingMiniCard.displayName = "TrackingMiniCard";
