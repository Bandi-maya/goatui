"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ItemPhoto {
  id: string;
  /** Image address. */
  src: string;
  /** Alt text describing the photo. */
  alt: string;
}

export interface ItemPhotoRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Photos of the item. Empty reads No photo yet. */
  photos: ItemPhoto[];
  /** Controlled photo index. */
  index?: number;
  /** Initial photo index when uncontrolled. */
  defaultIndex?: number;
  /** Called with the new index. */
  onIndexChange?: (index: number) => void;
}

/** An item photo row. One photo at a time with chevron buttons to step back and forward, and Photo 2 of 3 in words. The buttons stop at the ends and are disabled there. With no photos it reads No photo yet. Controlled or uncontrolled. */
const ItemPhotoRow = React.forwardRef<HTMLDivElement, ItemPhotoRowProps>(({ photos, index, defaultIndex = 0, onIndexChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultIndex);
  const cur = Math.min(Math.max(index ?? inner, 0), Math.max(photos.length - 1, 0));
  const go = (n: number) => { if (index === undefined) setInner(n); onIndexChange?.(n); };
  const arrow = "flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-primary text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";
  if (photos.length === 0) return <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-dashed border-border", className)} {...props}><p role="status" className="text-sm font-semibold text-foreground">No photo yet</p></div>;
  const p = photos[cur];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <img src={p.src} alt={p.alt} className="h-40 w-full rounded-md border-2 border-border bg-muted object-cover" />
      <div className="mt-2 flex items-center justify-between gap-2">
        <button type="button" aria-label="Previous photo" disabled={cur === 0} onClick={() => go(cur - 1)} className={arrow}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 4.5L7 10l5.5 5.5" /></svg></button>
        <p role="status" className="text-xs font-semibold text-foreground">Photo {cur + 1} of {photos.length}</p>
        <button type="button" aria-label="Next photo" disabled={cur === photos.length - 1} onClick={() => go(cur + 1)} className={arrow}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5" /></svg></button>
      </div>
    </div>
  );
});
ItemPhotoRow.displayName = "ItemPhotoRow";

export { ItemPhotoRow };
