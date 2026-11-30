"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface StyleReferencePhotoSlotTileProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onSelect" | "title"> {
  label?: string;
  filled?: boolean;
  caption?: string;
  onAdd?: () => void;
}

/** Style reference photo slot tile: an empty slot to add a reference photo, or a filled placeholder with caption. */
export const StyleReferencePhotoSlotTile = React.forwardRef<HTMLButtonElement, StyleReferencePhotoSlotTileProps>(function StyleReferencePhotoSlotTile(
  { className, label = "Front", filled = false, caption = "Textured crop, short sides", onAdd, ...props }, ref
) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onAdd}
      aria-label={filled ? `${label} reference photo: ${caption}` : `Add ${label} reference photo`}
      className={cn(
        "flex aspect-[3/4] w-24 flex-col items-center justify-center gap-1 rounded-lg border p-2 text-center transition-colors duration-150 ease-out motion-reduce:transition-none",
        filled ? "border-border bg-muted" : "border-dashed border-border bg-background hover:bg-muted",
        FOCUS_RING,
        className
      )}
      {...props}
    >
      <span className="text-xs font-semibold text-foreground">{label}</span>
      <span className="break-words text-[10px] leading-tight text-muted-foreground">{filled ? caption : "Tap to add photo"}</span>
    </button>
  );
});
