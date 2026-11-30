"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StickyCartBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  name: string;
  /** Price text, such as "$89.00". */
  price: string;
  /** Old price text, shown struck through. */
  compareAt?: string;
  /** Chosen options, such as "Olive, M". */
  summary?: string;
  /** Shown instead of adding when no variant is picked. */
  disabledReason?: string;
  added?: boolean;
  onAdd?: () => void;
}

/** A bar that sticks to the bottom of the screen with the product, price and one add button. When a choice is missing the button is disabled and says why. Once added it reads Added to cart. */
const StickyCartBar = React.forwardRef<HTMLElement, StickyCartBarProps>(({ name, price, compareAt, summary, disabledReason, added = false, onAdd, className, ...props }, ref) => (
  <section ref={ref} aria-label="Add to cart" className={cn("sticky bottom-0 z-10 flex w-full items-center gap-3 border-t border-border bg-card p-3", className)} {...props}>
    <div className="min-w-0 flex-1">
      <p className="truncate text-sm font-medium text-foreground">{name}</p>
      <p className="truncate text-xs text-muted-foreground">{summary}</p>
    </div>
    <p className="text-right tabular-nums"><span className="block text-base font-semibold text-foreground">{price}</span>{compareAt && <s className="block text-xs text-muted-foreground"><span className="sr-only">Was </span>{compareAt}</s>}</p>
    <button type="button" disabled={!!disabledReason} onClick={onAdd} className={cn("min-h-11 shrink-0 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-50", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
      {disabledReason ?? (added ? "Added to cart" : "Add to cart")}
    </button>
    <span role="status" className="sr-only">{added ? `${name} added to cart` : ""}</span>
  </section>
));
StickyCartBar.displayName = "StickyCartBar";

export { StickyCartBar };
