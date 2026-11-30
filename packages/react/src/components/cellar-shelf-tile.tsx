"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface CellarShelfTileProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Shelf name, for example "Rack B, shelf 3". */
  shelf: string;
  count: number;
  capacity: number;
  /** Short contents line, for example "Rioja, Barolo". */
  contents?: string;
  onOpen?: () => void;
}

/** Shelf tile with a slot grid that shows how full it is. Fill is also written as text. */
export const CellarShelfTile = React.forwardRef<HTMLButtonElement, CellarShelfTileProps>(({ shelf, count, capacity, contents, onOpen, className, label, ...props }, ref) => {
  const slots = Math.min(capacity, 12);
  const filled = capacity > 0 ? Math.round((Math.min(count, capacity) / capacity) * slots) : 0;
  const full = count >= capacity;
  return (
    <button ref={ref} type="button" disabled={!onOpen} onClick={onOpen} aria-label={label ?? `${shelf}, ${count} of ${capacity} slots used`} className={cn("box-border grid w-full max-w-48 appearance-none gap-2 rounded-xl border border-border bg-card p-3 text-left text-foreground transition-transform enabled:hover:bg-muted enabled:active:scale-[0.98] motion-reduce:enabled:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      <span className="text-sm font-semibold">{shelf}</span>
      <span aria-hidden className="grid grid-cols-6 gap-1">{Array.from({ length: slots }, (_, i) => <span key={i} className={cn("h-5 rounded-full", i < filled ? "bg-primary" : "border border-border bg-muted")} />)}</span>
      <span className="text-xs tabular-nums text-muted-foreground">{count} of {capacity}{full ? " · Full" : ""}</span>
      {contents && <span className="truncate text-xs text-muted-foreground">{contents}</span>}
    </button>
  );
});
CellarShelfTile.displayName = "CellarShelfTile";
