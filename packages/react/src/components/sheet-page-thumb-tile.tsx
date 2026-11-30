"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SheetPageThumbTileProps extends Base {
  /** Page number, starting at 1. */
  page: number;
  total?: number;
  /** Scan or render of the page. A staff sketch shows when empty. */
  src?: string;
  current?: boolean;
  onOpen?: () => void;
}

/** Sheet music page thumbnail. The current page says so in words. */
export const SheetPageThumbTile = React.forwardRef<HTMLDivElement, SheetPageThumbTileProps>(({ page, total, src, current, onOpen, className, label, ...props }, ref) => {
  const inner = (
    <>
      <div className="grid aspect-[3/4] w-full place-items-center overflow-hidden rounded-md border border-border bg-muted">
        {src ? <img src={src} alt={`Page ${page}`} className="h-full w-full object-cover" /> : <div className="w-4/5" aria-hidden>{[0, 1, 2, 3].map((i) => <div key={i} className="mb-2 h-1.5 border-y border-muted-foreground/40" />)}</div>}
      </div>
      <p className="m-0 mt-1.5 text-xs tabular-nums text-muted-foreground">{label ?? `Page ${page}${total ? ` of ${total}` : ""}`}{current ? " \u00b7 Current" : ""}</p>
    </>
  );
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[7.5rem] rounded-xl border bg-card p-2", current ? "border-primary" : "border-border", className)} {...props}>
      {onOpen ? <button type="button" onClick={onOpen} aria-label={`Open page ${page}`} aria-current={current ? "page" : undefined} className="block w-full appearance-none border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{inner}</button> : inner}
    </div>
  );
});
SheetPageThumbTile.displayName = "SheetPageThumbTile";
