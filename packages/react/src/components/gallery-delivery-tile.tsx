"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GalleryDeliveryTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Gallery name. */
  gallery: string;
  /** Images edited so far. */
  edited: number;
  /** Images promised in the gallery. */
  total: number;
  /** Delivery date text. */
  due: string;
  /** Days left until delivery. Negative means late. Supplied by the parent. */
  daysLeft: number;
}

/** A gallery delivery progress tile. A big count of edited images over the total, a bar, the delivery date, and a state in words: On track (success), Due soon, behind (warning, two days or fewer with under 80 percent done), Late (destructive) or Delivered when every image is edited. */
const GalleryDeliveryTile = React.forwardRef<HTMLDivElement, GalleryDeliveryTileProps>(({ gallery, edited, total, due, daysLeft, className, ...props }, ref) => {
  const done = edited >= total, late = !done && daysLeft < 0;
  const behind = !done && !late && daysLeft <= 2 && edited / Math.max(1, total) < 0.8;
  const pct = Math.min(100, Math.round((edited / Math.max(1, total)) * 100));
  const word = done ? "Ready to deliver" : late ? `Late by ${-daysLeft} ${-daysLeft === 1 ? "day" : "days"}` : behind ? `Behind, due in ${daysLeft} ${daysLeft === 1 ? "day" : "days"}` : `On track, due ${due}`;
  const tone = late ? { b: "border-destructive", f: "bg-destructive" } : behind ? { b: "border-warning", f: "bg-warning" } : { b: "border-success", f: "bg-success" };
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", tone.b, className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{gallery}</p>
      <p className="mt-1 text-4xl font-bold tabular-nums text-foreground">{edited}<span className="text-lg font-semibold text-muted-foreground"> / {total}</span></p>
      <div role="progressbar" aria-label="Images edited" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(edited, total)} className="mt-3 h-2.5 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md transition-[width] duration-200 ease-out", tone.f)} style={{ width: `${pct}%` }} /></div>
      <p className="mt-1.5 text-xs text-foreground">{pct} percent edited</p>
      <p role="status" className="text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
GalleryDeliveryTile.displayName = "GalleryDeliveryTile";

export { GalleryDeliveryTile };
