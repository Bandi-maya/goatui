"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface BatchSelectThumbnailProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onSelect"> {
  imageUrl?: string;
  /** Accessible name, e.g. the file name. */
  name?: string;
  selected?: boolean;
  /** Selection order badge, e.g. 3 = third picked. */
  selectionIndex?: number;
  onSelect?: (selected: boolean) => void;
}

/** Batch select thumbnail: a photo tile for batch edits with a selection count badge. */
export const BatchSelectThumbnail = React.forwardRef<HTMLButtonElement, BatchSelectThumbnailProps>(function BatchSelectThumbnail(
  { className, imageUrl, name, selected = false, selectionIndex, onSelect, ...props }, ref
) {
  return (
    <button
      ref={ref}
      type="button"
      role="checkbox"
      aria-checked={selected}
      aria-label={name ?? "Photo"}
      onClick={() => onSelect?.(!selected)}
      className={cn(
        "relative block size-20 overflow-hidden rounded-lg transition-[box-shadow] duration-150 ease-out motion-reduce:transition-none",
        selected && "ring-2 ring-primary ring-offset-2 ring-offset-background",
        FOCUS_RING,
        className
      )}
      {...props}
    >
      {imageUrl ? <img alt="" src={imageUrl} className="size-full object-cover" /> : <span aria-hidden="true" className="block size-full bg-muted" />}
      {selected && (
        <span className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold tabular-nums text-primary-foreground">
          {selectionIndex ?? <TickIcon size={10} />}
        </span>
      )}
    </button>
  );
});
