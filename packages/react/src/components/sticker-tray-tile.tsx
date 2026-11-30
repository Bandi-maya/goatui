"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface StickerTrayTileProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onSelect"> {
  imageUrl?: string;
  /** Accessible sticker name, e.g. "party hat". */
  name?: string;
  onSelect?: () => void;
}

/** Sticker tray tile: one sticker in the tray, tapped to place it. */
export const StickerTrayTile = React.forwardRef<HTMLButtonElement, StickerTrayTileProps>(function StickerTrayTile(
  { className, imageUrl, name, onSelect, ...props }, ref
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={`Add ${name ?? "sticker"}`}
      onClick={onSelect}
      className={cn(
        "flex size-16 items-center justify-center rounded-xl border border-border bg-card transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none",
        FOCUS_RING,
        className
      )}
      {...props}
    >
      {imageUrl ? <img alt="" src={imageUrl} className="size-12 object-contain" /> : <span aria-hidden="true" className="size-12 rounded-lg bg-muted" />}
    </button>
  );
});
