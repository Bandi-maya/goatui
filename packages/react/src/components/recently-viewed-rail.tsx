"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ViewedItem { id: string; name: string; src: string; priceText: string; href?: string }
export interface RecentlyViewedRailProps extends Omit<LoaderBaseProps, "children" | "onChange" | "onSelect" | "title"> {
  items: ViewedItem[];
  heading?: string;
  onItemSelect?: (item: ViewedItem) => void;
  onClear?: () => void;
}

/** Horizontal scroll rail of recently viewed products with an optional Clear action. */
export const RecentlyViewedRail = React.forwardRef<HTMLDivElement, RecentlyViewedRailProps>(({ items, heading = "Recently viewed", onItemSelect, onClear, className, label, ...props }, ref) => {
  if (items.length === 0) return null;
  return (
    <section ref={ref} aria-label={label ?? heading} className={cn("box-border grid w-full max-w-xl gap-2", className)} {...props}>
      <div className="flex items-center justify-between gap-2"><h3 className="m-0 text-sm font-semibold text-foreground">{heading}</h3>{onClear && <button type="button" onClick={onClear} className="appearance-none border-0 bg-transparent p-0 text-xs font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Clear</button>}</div>
      <ul className="m-0 flex list-none gap-3 overflow-x-auto p-0.5">
        {items.map((it) => (
          <li key={it.id} className="w-28 shrink-0">
            <a href={it.href} onClick={(e) => { if (onItemSelect) { if (!it.href) e.preventDefault(); onItemSelect(it); } }} tabIndex={0} className="grid gap-1 rounded-lg text-inherit no-underline transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">
              <img src={it.src} alt="" className="block aspect-square w-full rounded-lg border border-border bg-muted object-cover" />
              <span className="truncate text-xs text-foreground">{it.name}</span>
              <span className="text-xs font-semibold tabular-nums text-foreground">{it.priceText}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
});
RecentlyViewedRail.displayName = "RecentlyViewedRail";
