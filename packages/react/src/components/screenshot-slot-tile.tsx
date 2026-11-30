"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ScreenshotSlotTileProps extends Base {
  /** Device or slot name, for example "Phone 1". */
  slot: string;
  /** Size hint, for example "1080 x 1920". */
  size?: string;
  /** Image url. Empty slots show a placeholder. */
  src?: string;
  onAdd?: () => void;
  onRemove?: () => void;
}

/** Screenshot slot. Empty slots say "Empty" and offer Add, filled slots offer Remove. */
export const ScreenshotSlotTile = React.forwardRef<HTMLDivElement, ScreenshotSlotTileProps>(({ slot, size, src, onAdd, onRemove, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-28 shrink-0", className)} {...props}>
    <div className={cn("grid aspect-[9/16] w-full place-items-center overflow-hidden rounded-lg border", src ? "border-border bg-muted" : "border-dashed border-border bg-transparent")}>{src ? <img src={src} alt={`${slot} screenshot`} className="h-full w-full object-cover" /> : <span className="text-xs font-medium text-muted-foreground">Empty</span>}</div>
    <p className="m-0 mt-1 truncate text-xs font-semibold text-foreground">{label ?? slot}</p>
    {size && <p className="m-0 truncate text-[11px] tabular-nums text-muted-foreground">{size}</p>}
    {!src && onAdd && <button type="button" onClick={onAdd} aria-label={`Add screenshot to ${slot}`} className="mt-1 h-7 appearance-none rounded-full border border-border bg-card px-2.5 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add</button>}
    {src && onRemove && <button type="button" onClick={onRemove} aria-label={`Remove ${slot} screenshot`} className="mt-1 h-7 appearance-none rounded-full border border-border bg-card px-2.5 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Remove</button>}
  </div>
));
ScreenshotSlotTile.displayName = "ScreenshotSlotTile";
