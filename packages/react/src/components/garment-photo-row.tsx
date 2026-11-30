"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarmentPhoto {
  /** Image URL. Leave empty to show a placeholder. */
  src?: string;
  /** What the photo shows, for example Before. */
  label: string;
}

export interface GarmentPhotoRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Garment name. */
  garment: string;
  /** Photos of the garment. */
  photos: GarmentPhoto[];
  /** Most photos shown before a count. */
  maxShown?: number;
  /** Called when Add photo is pressed. */
  onAdd?: () => void;
}

/** A customer garment photo row. The garment, a strip of photos each with its label (a placeholder with No photo yet when the URL is empty), a count of hidden photos and an Add photo button. */
const GarmentPhotoRow = React.forwardRef<HTMLDivElement, GarmentPhotoRowProps>(({ garment, photos, maxShown = 3, onAdd, className, ...props }, ref) => {
  const shown = photos.slice(0, maxShown), hidden = photos.length - shown.length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2"><p className="break-words text-sm font-semibold text-foreground">{garment}</p>{onAdd && <button type="button" onClick={onAdd} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Add photo</button>}</div>
      <div className="mt-2 flex flex-wrap gap-2">
        {shown.map((p, i) => (
          <figure key={`${p.label}-${i}`} className="w-20">
            {p.src ? <img src={p.src} alt={`${garment}, ${p.label}`} className="h-20 w-20 rounded-md border-2 border-border object-cover" /> : <div role="img" aria-label={`${garment}, ${p.label}, no photo yet`} className="flex h-20 w-20 items-center justify-center rounded-md border-2 border-dashed border-border px-1 text-center text-xs text-muted-foreground">No photo yet</div>}
            <figcaption className="mt-0.5 text-xs font-semibold text-foreground">{p.label}</figcaption>
          </figure>
        ))}
        {hidden > 0 && <div className="flex h-20 w-20 items-center justify-center rounded-md border-2 border-border text-xs font-semibold text-foreground">+{hidden} more</div>}
      </div>
    </div>
  );
});
GarmentPhotoRow.displayName = "GarmentPhotoRow";

export { GarmentPhotoRow };
