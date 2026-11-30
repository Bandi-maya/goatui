"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AisleGroupHeaderProps extends Omit<React.HTMLAttributes<HTMLHeadingElement>, "onChange" | "defaultValue"> {
  name: string;
  /** Items in the group. */
  items: number;
  /** Items already in the basket. */
  inBasket?: number;
  /** For example Aisle 4. */
  aisle?: string;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Id of the list this header controls. */
  controls?: string;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A store section header for a shopping list. It is a heading with a button that folds the group, a chevron, the section name, how many items are in the basket, and a small bar. A finished group says All in basket. */
const AisleGroupHeader = React.forwardRef<HTMLHeadingElement, AisleGroupHeaderProps>(({ name, items, inBasket = 0, aisle, expanded, defaultExpanded = true, onExpandedChange, controls, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultExpanded), open = expanded ?? inner, finished = items > 0 && inBasket >= items;
  return (
    <h3 ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" aria-expanded={open} aria-controls={controls} onClick={() => { setInner(!open); onExpandedChange?.(!open); }} className={cn("flex min-h-12 w-full items-center gap-3 rounded-md border-l-4 border-foreground bg-muted px-3 text-left", focus)}>
        <svg viewBox="0 0 20 20" aria-hidden className={cn("h-4 w-4 shrink-0 text-foreground transition-transform duration-200 motion-reduce:transition-none", !open && "-rotate-90")} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8l5 5 5-5" /></svg>
        <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-foreground">{name}</span>{aisle && <span className="block text-xs font-normal text-muted-foreground">{aisle}</span>}</span>
        <span className="shrink-0 text-right text-xs font-normal"><span className="block font-semibold tabular-nums text-foreground">{finished ? "All in basket" : `${inBasket} of ${items}`}</span><span aria-hidden className="mt-1 block h-1.5 w-16 rounded-[3px] border border-foreground"><span style={{ width: `${items ? Math.min(100, (inBasket / items) * 100) : 0}%` }} className="block h-full bg-foreground" /></span></span>
      </button>
    </h3>
  );
});
AisleGroupHeader.displayName = "AisleGroupHeader";

export { AisleGroupHeader };
