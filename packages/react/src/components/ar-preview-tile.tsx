"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EyeIcon } from "../lib/icons";

/** Preview a product in your own room with AR, with the dimensions it needs. */
export interface ArPreviewTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPreview"> {
  productName?: string;
  dimensionsLabel?: string;
  fitsNote?: string;
  onPreview?: () => void;
}

export const ArPreviewTile = React.forwardRef<HTMLDivElement, ArPreviewTileProps>(
  function ArPreviewTile(
    {
      className,
      productName = "Oslo 2-seater sofa",
      dimensionsLabel = "172 x 88 x 82 cm",
      fitsNote = "Fits through a standard 76 cm doorway",
      onPreview,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "overflow-hidden rounded-md border border-border bg-card shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="relative h-36 bg-gradient-to-b from-border/50 to-border">
          <span className="absolute inset-x-8 bottom-0 h-16 rounded-t-md border border-b-0 border-border bg-card/80" aria-hidden="true" />
          <span className="absolute left-10 bottom-2 h-3 w-3 rounded-sm bg-border" aria-hidden="true" />
          <span className="absolute right-10 bottom-2 h-3 w-3 rounded-sm bg-border" aria-hidden="true" />
          <span className="absolute left-3 top-3 rounded-full bg-card/90 px-2 py-0.5 text-[10px] text-muted-foreground tabular-nums">
            {dimensionsLabel}
          </span>
        </div>
        <div className="p-3 sm:p-4">
          <p className="truncate text-sm font-medium text-foreground">{productName}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{fitsNote}</p>
          <button
            type="button"
            onClick={onPreview}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
          >
            <EyeIcon className="h-3.5 w-3.5" /> View in your space
          </button>
        </div>
      </div>
    );
  }
);

export default ArPreviewTile;
